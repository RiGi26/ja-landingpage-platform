export type PriceMap = Record<string, number>
export type PublicOffer = {
  id: string
  platform: 'lms' | 'stock'
  tier: string
  tierDisplayName: 'Basic' | 'Pro'
  priceMonthly: number
  priceYearly: null
  offerVersion: 'basic-pro-2026-10-v1'
  publicTier: 'basic' | 'pro'
  periods: ['monthly']
  features: string[]
}
export type PricingCatalog =
  | { mode: 'unavailable' }
  | { mode: 'legacy'; priceMap: PriceMap }
  | { mode: 'basic-pro'; offers: PublicOffer[] }
  | { mode: 'stock-rollout'; offers: PublicOffer[] | null; lmsPrices: PriceMap | null }

/** Stock can publish its approved quote while the LMS commercial contract stays unchanged. */
export function normalizeStockPricingRollout(legacyInput: unknown, stockInput: unknown): PricingCatalog {
  const legacy = normalizePricingCatalog(legacyInput)
  const quote = stockInput as { offerVersion?: unknown; salesEnabled?: unknown; plans?: unknown } | null
  let offers: PublicOffer[] | null = null
  if (quote?.offerVersion === 'basic-pro-2026-10-v1' && quote.salesEnabled === false && Array.isArray(quote.plans)) {
    const expected = [{ tier: 'basic', suffix: '2001', amount: 149000 }, { tier: 'pro', suffix: '2002', amount: 359000 }]
    const rows: unknown[] = quote.plans
    const valid = expected.map(item => rows.filter((value): value is PublicOffer => {
      const plan = value as PublicOffer | null
      return plan?.id === `5dc6f4d0-6ef8-4b61-9950-7b4b1e8a${item.suffix}` && plan.platform === 'stock' &&
        plan.publicTier === item.tier && plan.tier === (item.tier === 'basic' ? 'starter' : 'pro') &&
        plan.tierDisplayName === (item.tier === 'basic' ? 'Basic' : 'Pro') && plan.offerVersion === quote.offerVersion &&
        plan.priceMonthly === item.amount && plan.priceYearly === null && Array.isArray(plan.periods) &&
        plan.periods.length === 1 && plan.periods[0] === 'monthly' && Array.isArray(plan.features) &&
        plan.features.length > 0 && plan.features.every(feature => typeof feature === 'string')
    }))
    if (rows.length === 2 && valid.every(matches => matches.length === 1)) offers = valid.map(matches => matches[0])
  }
  return { mode: 'stock-rollout', offers, lmsPrices: legacy.mode === 'legacy' ? legacy.priceMap : null }
}

/** A static export publishes a verified build snapshot; no runtime ISR claim. */
export function normalizePricingCatalog(input: unknown): PricingCatalog {
  if (!input || typeof input !== 'object' || !('plans' in input) || !Array.isArray(input.plans)) return { mode: 'unavailable' }
  const plans = input.plans.filter((row): row is Record<string, unknown> => row && typeof row === 'object' && (row.platform === 'lms' || row.platform === 'stock'))
  if (plans.some((plan) => plan.offerVersion != null)) {
    const offers: PublicOffer[] = []
    const amounts = { lms: { basic: 119000, pro: 299000 }, stock: { basic: 149000, pro: 359000 } }
    const expectedIds = { lms: { basic: '5dc6f4d0-6ef8-4b61-9950-7b4b1e8a1001', pro: '5dc6f4d0-6ef8-4b61-9950-7b4b1e8a1002' }, stock: { basic: '5dc6f4d0-6ef8-4b61-9950-7b4b1e8a2001', pro: '5dc6f4d0-6ef8-4b61-9950-7b4b1e8a2002' } }
    for (const platform of ['lms', 'stock'] as const) {
      for (const tier of ['basic', 'pro'] as const) {
        const matches = plans.filter((plan) => plan.platform === platform && plan.publicTier === tier)
        if (matches.length !== 1) return { mode: 'unavailable' }
        const plan = matches[0]
        if (plan.offerVersion !== 'basic-pro-2026-10-v1' || plan.id !== expectedIds[platform][tier] ||
            plan.tier !== (tier === 'basic' ? 'starter' : 'pro') || plan.priceMonthly !== amounts[platform][tier] || plan.priceYearly !== null ||
            plan.tierDisplayName !== (tier === 'basic' ? 'Basic' : 'Pro') || !Array.isArray(plan.periods) ||
            plan.periods.length !== 1 || plan.periods[0] !== 'monthly' || !Array.isArray(plan.features) ||
            !plan.features.length || !plan.features.every((feature) => typeof feature === 'string')) return { mode: 'unavailable' }
        offers.push(plan as unknown as PublicOffer)
      }
    }
    if (plans.length !== 4) return { mode: 'unavailable' }
    return { mode: 'basic-pro', offers }
  }
  const priceMap: PriceMap = {}
  for (const platform of ['lms', 'stock']) {
    for (const tier of ['starter', 'pro', 'enterprise']) {
      const matches = plans.filter((plan) => plan.platform === platform && plan.tier === tier)
      if (matches.length !== 1) return { mode: 'unavailable' }
      const plan = matches[0]
      if (typeof plan.priceMonthly !== 'number' || !Number.isFinite(plan.priceMonthly) || plan.priceMonthly <= 0 ||
          typeof plan.priceYearly !== 'number' || !Number.isFinite(plan.priceYearly) || plan.priceYearly <= 0) return { mode: 'unavailable' }
      priceMap[`${platform}:${tier}:monthly`] = plan.priceMonthly
      priceMap[`${platform}:${tier}:yearly`] = plan.priceYearly
    }
  }
  return { mode: 'legacy', priceMap }
}
