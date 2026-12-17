import { getCatalog } from './pricing/getCatalog'
import type { Metadata } from 'next'
import '@/app/prototype-agy/prototype.css'
import WebzokaPrototype from '@/components/prototype-agy/WebzokaPrototype'

export const metadata: Metadata = {
  title: 'Webzoka System Solutions',
  description: 'Kelola pesanan dan persediaan dengan Webzoka Stock atau konsultasikan kebutuhan website dan sistem bisnis Anda.',
  alternates: { canonical: 'https://www.webzoka.com/' },
  openGraph: {
    title: 'Webzoka System Solutions',
    description: 'Kelola pesanan dan persediaan dengan Webzoka Stock atau konsultasikan kebutuhan website dan sistem bisnis Anda.',
    url: 'https://www.webzoka.com/',
    images: ['/images/logo-light.jpg'],
  },
}

export default async function Page() {
  const catalog = await getCatalog()
  const offers = catalog.mode === 'basic-pro' || catalog.mode === 'stock-rollout' ? catalog.offers : null
  return <WebzokaPrototype offers={offers?.filter(offer => offer.platform === 'stock')} />
}
