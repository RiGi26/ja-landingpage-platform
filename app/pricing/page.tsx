import PricingPageClient from './PricingPageClient'
import { getCatalog } from './getCatalog'

export default async function PricingPage() {
  return <PricingPageClient catalog={await getCatalog()} />
}
