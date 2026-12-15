import PricingPageClient from './PricingPageClient'
import { normalizePricingCatalog, normalizeStockPricingRollout, type PricingCatalog } from './catalog'

// Static export: prices are verified at build time. A catalog release requires
// an authorized rebuild and deployed-page comparison; there is no runtime ISR.

const SUPERADMIN_URL = (process.env.SUPERADMIN_URL || 'https://superadmin.webzoka.com').replace(/\/+$/, '')
const EXPECTED_VERSION = process.env.PRICING_EXPECTED_OFFER_VERSION
const EXPECTED_STOCK_VERSION = process.env.PRICING_EXPECTED_STOCK_OFFER_VERSION

async function getCatalog(): Promise<PricingCatalog> {
  if (!EXPECTED_VERSION) {
    const read = async (path: string) => {
      try {
        const response = await fetch(`${SUPERADMIN_URL}${path}`, { cache: 'force-cache', signal: AbortSignal.timeout(5000) })
        return response.ok ? await response.json() : null
      } catch { return null }
    }
    const [legacy, stock] = await Promise.all([read('/api/public/plans'), read('/api/public/stock-price-quotes')])
    const catalog = normalizeStockPricingRollout(legacy, stock)
    if (EXPECTED_STOCK_VERSION && (EXPECTED_STOCK_VERSION !== 'basic-pro-2026-10-v1'
      || catalog.mode !== 'stock-rollout' || !catalog.offers)) {
      throw new Error('Stock pricing publication stopped: the approved Core quotes could not be verified.')
    }
    return catalog
  }
  try {
    const url = new URL(`${SUPERADMIN_URL}/api/public/plans`)
    if (EXPECTED_VERSION) url.searchParams.set('offer_version', EXPECTED_VERSION)
    const res = await fetch(url, { cache: 'force-cache' })
    if (!res.ok) throw new Error('The Core pricing catalog is unavailable.')
    const catalog = normalizePricingCatalog(await res.json())
    if (EXPECTED_VERSION && (EXPECTED_VERSION !== 'basic-pro-2026-10-v1' || catalog.mode !== 'basic-pro')) {
      throw new Error('The approved pricing catalog version is not ready for publication.')
    }
    return catalog
  } catch {
    if (EXPECTED_VERSION) throw new Error('Pricing publication stopped: the approved Core catalog could not be verified.')
    return { mode: 'unavailable' }
  }
}

export default async function PricingPage() {
  return <PricingPageClient catalog={await getCatalog()} />
}
