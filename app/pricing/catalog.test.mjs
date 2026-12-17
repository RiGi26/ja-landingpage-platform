// Offline contract/render tests. No browser, database, application server, or network.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
const require = createRequire(import.meta.url)
const ts = require('typescript')
function load(file, customRequire) {
  const mod = { exports: {} }
  const source = readFileSync(new URL(file, import.meta.url), 'utf8')
  vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } }).outputText,
    { module: mod, exports: mod.exports, require: customRequire ?? require })
  return mod.exports
}
const { normalizePricingCatalog, normalizeStockPricingRollout } = load('./catalog.ts')
const plans = [
  ['lms', 'basic', 119000, '1001'], ['lms', 'pro', 299000, '1002'],
  ['stock', 'basic', 149000, '2001'], ['stock', 'pro', 359000, '2002'],
].map(([platform, publicTier, priceMonthly, suffix]) => ({
  id: `5dc6f4d0-6ef8-4b61-9950-7b4b1e8a${suffix}`, platform, publicTier,
  tier: publicTier === 'basic' ? 'starter' : 'pro', tierDisplayName: publicTier === 'basic' ? 'Basic' : 'Pro',
  priceMonthly, priceYearly: null, offerVersion: 'basic-pro-2026-10-v1', periods: ['monthly'], features: ['Verified fixture feature'],
}))
function render(catalog, platform, period = 'monthly') {
  let state = 0
  const Component = load('./PricingPageClient.tsx', (name) => {
    if (name === 'react') return { ...React, useState: (initial) => { const index = state++; return [index === 0 ? platform : index === 1 ? true : initial === 'monthly' ? period : initial, () => {}] }, useEffect: () => {}, useRef: () => ({ current: null }) }
    if (name === 'next/link') return { __esModule: true, default: ({ children, ...props }) => React.createElement('a', props, children) }
    if (name === '@/components/v43/V43Shell') return { __esModule: true, default: ({ children }) => React.createElement('div', null, children) }
    if (name === '@/components/PortalPickerModal') return { __esModule: true, default: () => null }
    if (name === '@/constants/site') return { WB_URL: 'https://website.example.test', waLink: (message) => `https://contact.example.test/?message=${encodeURIComponent(message)}` }
    return require(name)
  }).default
  return renderToStaticMarkup(React.createElement(Component, { catalog }))
}
test('a complete approved catalog yields four monthly offers', () => {
  const catalog = normalizePricingCatalog({ plans })
  assert.equal(catalog.mode, 'basic-pro')
  assert.equal(catalog.offers.length, 4)
})
for (const [name, input] of [
  ['outage', null], ['empty', { plans: [] }], ['partial', { plans: plans.slice(1) }],
  ['duplicate', { plans: [...plans, plans[0]] }], ['repriced', { plans: [{ ...plans[0], priceMonthly: 1 }, ...plans.slice(1)] }],
  ['unapproved annual', { plans: [{ ...plans[0], priceYearly: 1428000 }, ...plans.slice(1)] }],
  ['foreign ID', { plans: [{ ...plans[0], id: 'foreign' }, ...plans.slice(1)] }],
]) test(name + ' cannot become a stale or invented offer', () => assert.equal(normalizePricingCatalog(input).mode, 'unavailable'))
for (const platform of ['lms', 'stock']) test(platform + ' renders exactly two paid cards, monthly prices, and trial outside the cards', () => {
  const html = render(normalizePricingCatalog({ plans }), platform)
  assert.equal((html.match(/class="pricing-card /g) ?? []).length, 2)
  assert.ok(!html.includes('pricing-billing-toggle'))
  assert.ok(!html.includes('/tahun'))
  assert.ok(html.includes(platform === 'lms' ? '119.000' : '149.000'))
  assert.ok(html.includes(platform === 'lms' ? '299.000' : '359.000'))
  assert.ok(html.includes('Diskusikan ketersediaan trial'))
  assert.ok(!html.includes('Hemat '))
})
test('an unavailable catalog renders no paid cards or invented free price', () => {
  const html = render({ mode: 'unavailable' }, 'stock')
  assert.equal((html.match(/class="pricing-card /g) ?? []).length, 0)
  assert.ok(html.includes('Daftar paket belum dapat dimuat'))
})
test('legacy Stock also uses Core prices instead of its old hardcoded bypass', () => {
  const legacy = ['lms', 'stock'].flatMap((platform) => ['starter', 'pro', 'enterprise'].map((tier, index) => ({ platform, tier, priceMonthly: 199123 + index * 100000, priceYearly: 1991230 + index * 1000000 })))
  const catalog = normalizePricingCatalog({ plans: legacy })
  assert.equal(catalog.mode, 'legacy')
  const html = render(catalog, 'stock')
  assert.ok(html.includes('199.123'))
  assert.equal((html.match(/class="pricing-card /g) ?? []).length, 4)
})

const legacyPlans = ['lms', 'stock'].flatMap(platform => ['starter', 'pro', 'enterprise'].map((tier, index) => ({ platform, tier, priceMonthly: 199123 + index * 100000, priceYearly: 1991230 + index * 1000000 })))
const stockQuotes = { offerVersion: 'basic-pro-2026-10-v1', salesEnabled: false, plans: plans.filter(plan => plan.platform === 'stock') }

test('Stock-only pricing rollout publishes two quoted plans and preserves legacy LMS pricing', () => {
  const catalog = normalizeStockPricingRollout({ plans: legacyPlans }, stockQuotes)
  const stock = render(catalog, 'stock')
  assert.equal((stock.match(/class="pricing-card /g) ?? []).length, 2)
  assert.ok(stock.includes('149.000') && stock.includes('359.000'))
  assert.ok(stock.includes('Trial') === false)
  assert.ok(stock.includes('trial 14 hari'))
  assert.ok(stock.includes('Lanjut ke checkout Basic'))
  assert.ok(stock.includes('https://hub.webzoka.com/checkout/stock?plan=' + stockQuotes.plans[0].id))
  assert.ok(stock.includes('checkout/stock?plan=' + stockQuotes.plans[1].id))
  assert.ok(!stock.includes('duitku.com'))
  assert.equal(render(catalog, 'lms'), render(normalizePricingCatalog({ plans: legacyPlans }), 'lms'))
})

test('annual LMS selection never turns a monthly-only Stock offer into a free or annual quote', () => {
  const stock = render(normalizeStockPricingRollout({ plans: legacyPlans }, stockQuotes), 'stock', 'yearly')
  assert.ok(stock.includes('149.000') && stock.includes('359.000'))
  assert.ok(!/<span class="pricing-amount[^\"]*">Gratis<\/span>/.test(stock))
  assert.ok(!/<span class="text-gray-400 text-sm font-medium">\/tahun<\/span>/.test(stock))
  assert.ok(!stock.includes('pricing-billing-toggle'))
})

test('unverified Stock quote never falls back to the old three paid tiers; LMS survives', () => {
  for (const quote of [null, { ...stockQuotes, salesEnabled: true }, { ...stockQuotes, plans: stockQuotes.plans.slice(1) }, { ...stockQuotes, plans: [{ ...stockQuotes.plans[0], priceMonthly: 1 }, stockQuotes.plans[1]] }]) {
    const catalog = normalizeStockPricingRollout({ plans: legacyPlans }, quote)
    assert.equal((render(catalog, 'stock').match(/class="pricing-card /g) ?? []).length, 0)
    assert.equal(render(catalog, 'lms'), render(normalizePricingCatalog({ plans: legacyPlans }), 'lms'))
  }
})

test('a legacy catalog outage does not invent LMS prices or hide a valid Stock quote', () => {
  const catalog = normalizeStockPricingRollout(null, stockQuotes)
  assert.equal((render(catalog, 'stock').match(/class="pricing-card /g) ?? []).length, 2)
  assert.equal((render(catalog, 'lms').match(/class="pricing-card /g) ?? []).length, 0)
})

test('Pro links to Hub with an explicit sandbox notice', () => {
  const html = render(normalizeStockPricingRollout(null, stockQuotes), 'stock')
  assert.match(html, /Lanjut ke checkout Pro/)
  assert.match(html,/Pembayaran Sandbox/)
})
