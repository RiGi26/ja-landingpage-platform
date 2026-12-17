import type { Metadata } from 'next'
import '../prototype.css'
import PortfolioPageClient from '@/components/prototype-agy/PortfolioPageClient'

export const metadata: Metadata = {
  title: 'Portofolio Klien | Webzoka System Solutions',
  description:
    'Studi kasus proyek pengembangan website dan sistem custom oleh Webzoka System Solutions.',
  robots: { index: false, follow: false },
}

export default function PrototypePortfolioPage() {
  return <PortfolioPageClient preview />
}
