import type { Metadata } from 'next'
import '../prototype.css'
import CustomerHubPreview from '@/components/prototype-agy/CustomerHubPreview'

export const metadata: Metadata = {
  title: 'Preview UI Customer Hub | Webzoka System Solutions',
  description:
    'Preview visual terisolasi 4 layar Customer Hub Webzoka menggunakan data sintetis.',
  robots: { index: false, follow: false },
}

export default function PrototypeHubPage() {
  if (process.env.NODE_ENV === 'production') {
    return <a href="https://hub.webzoka.com/login">Masuk ke Customer Hub</a>
  }
  return <CustomerHubPreview />
}
