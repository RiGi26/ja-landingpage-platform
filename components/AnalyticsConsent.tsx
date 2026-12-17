'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import {
  getAnalyticsConsent,
  loadAnalytics,
  subscribeAnalyticsConsent,
  setAnalyticsConsent,
  type AnalyticsConsent as ConsentValue,
} from '@/lib/analytics'

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim()

export default function AnalyticsConsent() {
  const pathname = usePathname()
  const isV43 = ['/layanan', '/seluruh-layanan', '/tentang-kami', '/privacy', '/terms', '/pricing'].includes(pathname === '/' ? pathname : pathname.replace(/\/$/, ''))
  const consent = useSyncExternalStore(subscribeAnalyticsConsent, getAnalyticsConsent, () => null)
  const [showPreferences, setShowPreferences] = useState(false)
  const [overlayOpen, setOverlayOpen] = useState(false)
  const panelRef = useRef<HTMLElement>(null)
  const preferencesOpener = useRef<HTMLElement | null>(null)
  const visible = (consent === null || showPreferences) && (!isV43 || !overlayOpen)

  useEffect(() => {
    if (consent === 'granted') loadAnalytics(GA_MEASUREMENT_ID)
  }, [consent])

  useEffect(() => {
    const onReopen = (event: Event) => {
      const detail = (event as CustomEvent<{ opener?: HTMLElement }>).detail
      preferencesOpener.current = detail?.opener ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null)
      setShowPreferences(true)
    }
    const onOverlay = () => setOverlayOpen(Boolean(document.body.dataset.v43Overlay))
    onOverlay()
    document.addEventListener('webzoka:privacy-preferences', onReopen)
    document.addEventListener('webzoka:v43-overlay', onOverlay)
    return () => {
      document.removeEventListener('webzoka:privacy-preferences', onReopen)
      document.removeEventListener('webzoka:v43-overlay', onOverlay)
    }
  }, [])

  useEffect(() => {
    if (!isV43) return
    const measure = () => {
      const panel = visible ? panelRef.current : null
      const computedBottom = panel ? Number.parseFloat(window.getComputedStyle(panel).bottom) : 16
      const bottomOffset = Number.isFinite(computedBottom) ? computedBottom : 16
      const space = panel ? panel.getBoundingClientRect().height + bottomOffset + 16 : 0
      document.body.style.setProperty('--consent-space', `${space}px`)
    }
    document.body.classList.toggle('v43-consent-visible', visible)
    measure()
    const observer = new ResizeObserver(measure)
    if (panelRef.current) observer.observe(panelRef.current)
    window.addEventListener('resize', measure)
    return () => { observer.disconnect(); window.removeEventListener('resize', measure) }
  }, [isV43, pathname, visible])

  useEffect(() => {
    if (!isV43) return
    return () => {
      document.body.classList.remove('v43-consent-visible')
      document.body.style.removeProperty('--consent-space')
    }
  }, [isV43])

  useEffect(() => {
    if (showPreferences && visible) panelRef.current?.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true })
  }, [showPreferences, visible])

  const saveConsent = (nextConsent: ConsentValue) => {
    setAnalyticsConsent(nextConsent)
    setShowPreferences(false)
    if (isV43) {
      const target = showPreferences && preferencesOpener.current?.isConnected ? preferencesOpener.current : document.getElementById('main-content')
      requestAnimationFrame(() => target?.focus({ preventScroll: true }))
      const status = document.getElementById('interaction-status')
      if (status) status.textContent = nextConsent === 'granted' ? 'Analitik diterima.' : 'Analitik ditolak.'
    }
    preferencesOpener.current = null
  }

  if (isV43) return (
    <div className="analytics-controls v43">
      {visible ? (
        <section ref={panelRef} id="cookie-panel" role="dialog" aria-labelledby="analytics-consent-title" className="cookie-panel analytics-consent-panel">
          <h2 id="analytics-consent-title" className="sr-only">Pilihan analitik</h2>
          <div className="cookie-copy">
            <p>Kami memakai analitik untuk memperbaiki Webzoka. Pilihan ini bisa diubah kapan saja.</p>
            <a href="/privacy/">Kebijakan Privasi</a>
          </div>
          <div className="cookie-actions">
            <button type="button" className="cookie-choice" onClick={() => saveConsent('granted')}>Terima analitik</button>
            <button type="button" className="cookie-choice" onClick={() => saveConsent('denied')}>Tolak</button>
          </div>
        </section>
      ) : null}
    </div>
  )

  return (
    <div className="analytics-controls">
      {visible ? (
        <section
          ref={panelRef}
          role="dialog"
          aria-labelledby="analytics-consent-title"
          className="analytics-consent-panel fixed inset-x-4 bottom-4 z-[100] mx-auto rounded-[16px] border border-[#E2E8F0] bg-white/95 p-4 text-[#06132E] shadow-[0_12px_36px_-8px_rgba(6,19,46,0.14),0_2px_8px_-2px_rgba(6,19,46,0.06)] backdrop-blur-md animate-fade-in md:inset-x-auto md:right-6 md:bottom-6 md:w-[360px]"
          style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div className="flex items-center justify-between gap-3">
            <h2 id="analytics-consent-title" className="text-[14px] font-semibold tracking-[-0.01em] text-[#06132E]">
              Analitik Situs
            </h2>
            <a
              className="inline-flex min-h-[44px] -my-2.5 items-center px-1 text-[12px] font-medium text-[#475569] underline decoration-[#CBD5E1] underline-offset-4 transition-colors hover:text-[#06132E] hover:decoration-[#06132E]"
              href="/privacy/"
            >
              Kebijakan Privasi
            </a>
          </div>

          <p className="mt-1.5 text-[13px] leading-[1.5] text-[#475569]">
            Bantu kami meningkatkan Webzoka dengan analitik dasar.
          </p>

          <div className="mt-3.5 grid grid-cols-2 gap-2 sm:flex sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={() => saveConsent('denied')}
              className="min-h-[44px] sm:min-h-[38px] rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-[13px] font-semibold text-[#334155] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9] hover:text-[#06132E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]/40 cursor-pointer"
            >
              Tolak
            </button>
            <button
              type="button"
              onClick={() => saveConsent('granted')}
              className="min-h-[44px] sm:min-h-[38px] rounded-[10px] bg-[#0052CC] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#0044AD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]/50 cursor-pointer"
            >
              Terima
            </button>
          </div>
        </section>
      ) : null}
      <div id="mobile-consultation-slot" className="analytics-consultation-slot" data-consent-panel-visible={visible} />
    </div>
  )
}
