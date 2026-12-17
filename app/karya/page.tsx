import type { Metadata } from 'next'
import '@/app/prototype-agy/prototype.css'
import PortfolioPageClient from '@/components/prototype-agy/PortfolioPageClient'

export const metadata: Metadata = {
  title: 'Portofolio Webzoka',
  description: 'Lihat studi kasus website dan platform pembelajaran yang dikembangkan Webzoka untuk JapanArena.',
  alternates: { canonical: 'https://www.webzoka.com/karya/' },
  openGraph: {
    title: 'Portofolio Webzoka',
    description: 'Lihat studi kasus website dan platform pembelajaran yang dikembangkan Webzoka untuk JapanArena.',
    url: 'https://www.webzoka.com/karya/',
    images: ['/images/logo-light.jpg'],
  },
}

export default function Page() {
  return <PortfolioPageClient />
}
