import type { Metadata } from 'next'
import './prototype.css'
import WebzokaPrototype from '@/components/prototype-agy/WebzokaPrototype'

export const metadata: Metadata = {
  title: 'Webzoka System Solutions | Prototype Homepage v1.0',
  description:
    'Prototype interaktif homepage Webzoka.com: software operasional siap pakai Webzoka Stock dan pengembangan website serta sistem custom untuk bisnis Indonesia.',
  robots: { index: false, follow: false },
}

export default function PrototypeAgyPage() {
  return <WebzokaPrototype preview />
}
