'use client'

import { useState, useRef, useEffect } from 'react'
import { Check, Sparkles, ArrowRight, ExternalLink, GraduationCap, Cross, Pill, Bus, Boxes, WashingMachine, FolderOpen, Package, Lightbulb, ChevronDown, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Link from 'next/link'
import V43Shell from '@/components/v43/V43Shell'
import PortalPickerModal from '@/components/PortalPickerModal'
import { WB_URL, waLink } from '@/constants/site'
import type { PricingCatalog, PriceMap } from './catalog'

type Plan = { tier: string; price: number; priceYearly?: number; feat: string[]; popular?: boolean; desc?: string; promo?: string; cta?: string; isTrial?: boolean }
// Tabel banding fitur per-paket. Hanya isi untuk portal yang gating tier-nya
// SUDAH ditegakkan app (mis. Stock) — jangan jual beda fitur yang belum nyata.
// `tiers` sejajar dgn `cols`: boolean = centang/strip, string = nilai (mis. "3", "Tanpa batas").
type MatrixRow = { label: string; tiers: (boolean | string)[] }
type FeatureMatrix = { cols: string[]; rows: MatrixRow[]; note?: string }

const PLATFORMS: { id: string; name: string; subtitle: string; icon: LucideIcon; demoUrl: string; registerUrl: string; plans: Plan[]; featureMatrix?: FeatureMatrix; trialVerified?: boolean }[] = [
  {
    id: 'lms',
    name: 'Portal Belajar / LMS',
    subtitle: 'Sistem belajar & kursus online',
    icon: GraduationCap,
    demoUrl: 'https://lms.webzoka.com/demo',
    registerUrl: 'https://lms.webzoka.com/register',
    plans: [
      {
        tier: 'Trial', price: 0, isTrial: true,
        desc: 'Diskusikan ketersediaan dan ketentuan trial dengan tim kami.',
        feat: ['Ketentuan trial dikonfirmasi sebelum aktivasi.'],
      },
      { tier: 'Starter', price: 149000, priceYearly: 1490000, desc: 'Untuk kelas kecil yang baru mulai.', feat: ['100 Siswa', 'Materi & Sesi Belajar', 'Kuis & Ujian', 'Flashcard', 'Manajemen & Absensi Siswa', 'Portal Wali Murid'] },
      { tier: 'Growth', price: 399000, priceYearly: 3990000, desc: 'Untuk lembaga yang sedang berkembang.', feat: ['500 Siswa', 'Keuangan & Invoice', 'Laporan + Ekspor CSV', 'Notifikasi WhatsApp', 'Jadwal Kelas Live', 'Remidial (Buku Salah)', 'Ranking & Streak', 'Quiz Dadakan'], popular: true },
      { tier: 'Pro', price: 899000, priceYearly: 8990000, desc: 'Untuk sekolah & lembaga besar.', feat: ['Unlimited Siswa', 'Sertifikat Kelulusan', 'Multi-Pengajar', 'Blog / Artikel Publik', 'Analitik & Radar Siswa', 'Priority Support'] },
    ],
    // Semua baris gating-nya ditegakkan server: Fase A (laporan/WA/jadwal/keuangan/blog)
    // + Fase A.1 (multi-pengajar, sertifikat, kuota siswa) — 2026-06-26.
    // + Wave 1 mirror dari japan-arena-lms (2026-08-01): remidial/ranking/quiz
    // dadakan/insights — gating server ditegakkan di lib/entitlements.ts,
    // lihat MIRROR_PLAYBOOK.md §7 di ja-lms-platform untuk prosedurnya.
    featureMatrix: {
      cols: ['Starter', 'Growth', 'Pro'],
      note: 'Fitur mengikuti paket yang dipilih. Ketersediaan dan ketentuan trial dikonfirmasi sebelum aktivasi.',
      rows: [
        { label: 'Materi & sesi belajar (BAB)', tiers: [true, true, true] },
        { label: 'Kuis & ujian (mock test)', tiers: [true, true, true] },
        { label: 'Flashcard (spaced repetition)', tiers: [true, true, true] },
        { label: 'Manajemen & absensi siswa', tiers: [true, true, true] },
        { label: 'Portal wali murid (akses orang tua)', tiers: [true, true, true] },
        { label: 'Laporan + ekspor CSV', tiers: [false, true, true] },
        { label: 'Notifikasi WhatsApp otomatis', tiers: [false, true, true] },
        { label: 'Jadwal kelas live + reminder', tiers: [false, true, true] },
        { label: 'Keuangan & invoice', tiers: [false, true, true] },
        { label: 'Remidial (Buku Salah + drill)', tiers: [false, true, true] },
        { label: 'Ranking & streak belajar', tiers: [false, true, true] },
        { label: 'Quiz dadakan (pop quiz live)', tiers: [false, true, true] },
        { label: 'Multi-pengajar', tiers: [false, false, true] },
        { label: 'Sertifikat kelulusan', tiers: [false, false, true] },
        { label: 'Blog / artikel publik', tiers: [false, false, true] },
        { label: 'Analitik & radar siswa', tiers: [false, false, true] },
        { label: 'Jumlah siswa aktif', tiers: ['100', '500', 'Tanpa batas'] },
      ],
    },
  },
  {
    id: 'stock',
    name: 'Portal Operasi (Stock)',
    subtitle: 'Stok, pesanan & operasi bisnis',
    icon: Boxes,
    demoUrl: 'https://stock.webzoka.com/demo',
    registerUrl: 'https://stock.webzoka.com/register',
    plans: [
      {
        tier: 'Trial', price: 0, isTrial: true,
        desc: 'Diskusikan ketersediaan dan ketentuan trial dengan tim kami.',
        feat: ['Ketentuan trial dikonfirmasi sebelum aktivasi.'],
      },
      {
        tier: 'Starter', price: 199000, priceYearly: 1990000,
        desc: 'Untuk mulai rapikan pesanan & pembayaran harian.',
        feat: ['Dashboard ringkasan omzet & pesanan harian', 'Kelola pesanan (status: menunggu → dikirim)', 'Harga nego / ubah harga di kasir (POS)', 'Invoice & label pengiriman otomatis', 'Notifikasi WhatsApp ke pelanggan otomatis', 'Manajemen produk & katalog', 'Import produk massal via CSV', 'CRM pelanggan (riwayat + segmen)', 'Kode promo & diskon', '1 akun admin'],
      },
      {
        tier: 'Growth', price: 399000, priceYearly: 3990000, popular: true,
        desc: 'Untuk yang sudah rutin restock & butuh kontrol stok.',
        feat: ['Semua fitur Starter', 'Stok & lot tracking + stok opname', 'Kartu stok per produk (riwayat pergerakan)', 'Stok opname offline — tetap jalan tanpa internet', 'Pemantauan kadaluarsa (expiry monitoring)', 'Manajemen pemasok (purchase order)', 'Laporan keuangan & arus kas otomatis', 'Piutang & pembayaran tempo pelanggan', 'Sampai 3 akun tim & hak akses', 'Verifikasi pembayaran manual & COD'],
      },
      {
        tier: 'Pro', price: 899000, priceYearly: 8990000,
        desc: 'Untuk produksi skala besar & tim yang berkembang.',
        feat: ['Semua fitur Growth', 'Resep / BOM & modul Produksi', 'Perencanaan produksi (MRP)', 'SDM & Penggajian tim produksi', 'Akun & hak akses tim tanpa batas', 'Konfigurasi & white-label penuh', 'Prioritas dukungan teknis'],
      },
    ],
    featureMatrix: {
      cols: ['Starter', 'Growth', 'Pro'],
      note: 'Fitur mengikuti paket yang dipilih. Ketersediaan dan ketentuan trial dikonfirmasi sebelum aktivasi.',
      rows: [
        { label: 'Dashboard & laporan ringkas', tiers: [true, true, true] },
        { label: 'Kelola pesanan & invoice/label', tiers: [true, true, true] },
        { label: 'Harga nego di kasir (POS)', tiers: [true, true, true] },
        { label: 'Notifikasi WhatsApp otomatis', tiers: [true, true, true] },
        { label: 'Produk & katalog', tiers: [true, true, true] },
        { label: 'Import produk via CSV', tiers: [true, true, true] },
        { label: 'CRM & database pelanggan', tiers: [true, true, true] },
        { label: 'Kode promo & diskon', tiers: [true, true, true] },
        { label: 'Stok & Lot + Stok Opname', tiers: [false, true, true] },
        { label: 'Kartu stok per produk', tiers: [false, true, true] },
        { label: 'Stok opname offline (PWA)', tiers: [false, true, true] },
        { label: 'Pemantauan kadaluarsa', tiers: [false, true, true] },
        { label: 'Pemasok & Purchase Order', tiers: [false, true, true] },
        { label: 'Laporan keuangan & arus kas', tiers: [false, true, true] },
        { label: 'Piutang & pembayaran tempo', tiers: [false, true, true] },
        { label: 'Resep / BOM & Produksi', tiers: [false, false, true] },
        { label: 'Perencanaan produksi (MRP)', tiers: [false, false, true] },
        { label: 'SDM & Penggajian', tiers: [false, false, true] },
        { label: 'Jumlah akun tim', tiers: ['1', '3', 'Tanpa batas'] },
      ],
    },
  },

]

// Development products have no commercial URLs, prices, plans or trial offers.
const DEVELOPMENT_PLATFORMS = [
  { id: 'clinic', name: 'Portal Klinik', icon: Cross },
  { id: 'pharmacy', name: 'Portal Farmasi', icon: Pill },
  { id: 'rental', name: 'Portal Travel & Rental', icon: Bus },
  { id: 'laundry', name: 'Portal Laundry', icon: WashingMachine },
] as const

// Harga otoritatif dari Core DB (lihat /api/public/plans). Key: `${platform}:${coreTier}`.
// Tier tampilan → tier Core (enum): Starter→starter, Growth→pro, Pro→enterprise.
// Existing Starter/Growth/Pro mapping is preserved; trial availability is confirmed by consultation.

function coreTierOf(tier: string): 'starter' | 'pro' | 'enterprise' {
  return tier === 'Pro' ? 'enterprise' : tier === 'Growth' ? 'pro' : 'starter'
}

function resolvePrice(platformId: string, tier: string, fallback: number, period: 'monthly' | 'yearly', priceMap?: PriceMap): number {
  const live = priceMap?.[`${platformId}:${coreTierOf(tier)}:${period}`]
  return typeof live === 'number' && live > 0 ? live : fallback
}

// URL publik superadmin (Core) — endpoint status kampanye promo. Non-rahasia.
const SUPERADMIN_URL = 'https://superadmin.webzoka.com'

type CampaignStatus = { active: boolean; discountPct: number; tier: string; months: number }

export default function PricingPageClient({ catalog }: { catalog: PricingCatalog }) {
  const [activeTab, setActiveTab] = useState('lms')
  const [catalogReady, setCatalogReady] = useState(false)
  const [unavailablePlatform, setUnavailablePlatform] = useState<string | null>(null)
  const developmentPlatform = DEVELOPMENT_PLATFORMS.find(p => p.id === unavailablePlatform)
  const platformAvailable = catalog.mode !== 'unavailable' && (catalog.mode !== 'stock-rollout' ||
    (activeTab === 'stock' ? catalog.offers !== null : catalog.lmsPrices !== null))
  const showCommercialPlans = catalogReady && unavailablePlatform === null && platformAvailable
  const basicPro = catalog.mode === 'basic-pro' || (catalog.mode === 'stock-rollout' && activeTab === 'stock')
  const priceMap = catalog.mode === 'legacy' ? catalog.priceMap : catalog.mode === 'stock-rollout' ? catalog.lmsPrices ?? undefined : undefined
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly')
  const displayPeriod = basicPro ? 'monthly' : billingPeriod
  const basePlatform = PLATFORMS.find(p => p.id === activeTab) || PLATFORMS[0]
  const currentPlatform = basicPro && (catalog.mode === 'basic-pro' || catalog.mode === 'stock-rollout') ? {
    ...basePlatform,
    plans: (catalog.offers ?? []).filter((offer) => offer.platform === basePlatform.id).map((offer): Plan => ({
      tier: offer.tierDisplayName, price: offer.priceMonthly, feat: offer.features,
      popular: offer.platform !== 'stock' && offer.publicTier === 'pro', desc: offer.publicTier === 'basic' ? 'Untuk kebutuhan operasional inti.' : 'Untuk kapasitas dan pengelolaan yang lebih lengkap.',
    })),
    featureMatrix: {
      cols: ['Basic', 'Pro'],
      note: 'Harga per langganan Portal per bulan. Cakupan aktivasi dan ketentuan layanan dikonfirmasi bersama tim Webzoka.',
      rows: (basePlatform.id === 'lms' ? [
        { label: 'Materi, kuis, flashcard, dan administrasi siswa', tiers: [true, true] },
        { label: 'Siswa aktif', tiers: ['100', '500'] },
        { label: 'Lampiran materi', tiers: ['200 MiB', '1 GiB'] },
        { label: 'Laporan, jadwal kelas, dan keuangan', tiers: [false, true] },
        { label: 'Buku salah, ranking, dan kuis langsung', tiers: [false, true] },
      ] : [
        { label: 'Pesanan, katalog, invoice, dan label', tiers: [true, true] },
        { label: 'Stok, lot, opname, dan pemantauan kedaluwarsa', tiers: [true, true] },
        { label: 'Akun operator aktif', tiers: ['1', '3'] },
        { label: 'Pemasok dan purchase order', tiers: [false, true] },
        { label: 'Laporan keuangan dan arus kas', tiers: [false, true] },
      ]) as MatrixRow[],
    },
  } : basePlatform

  // Status kampanye promo (Fase 2) — fetch client-side saat mount agar badge
  // reflek toggle owner tanpa redeploy (halaman ini static export).
  const [campaign, setCampaign] = useState<CampaignStatus | null>(null)
  useEffect(() => {
    let alive = true
    fetch(`${SUPERADMIN_URL}/api/public/campaign`)
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (alive && d && typeof d.active === 'boolean') setCampaign(d) })
      .catch(() => { /* badge cukup tak muncul bila gagal */ })
    return () => { alive = false }
  }, [])

  // Static export resolves deep links after mount and on history navigation.
  // Keep purchases hidden until the requested product is known to be supported.
  useEffect(() => {
    const readPlatform = () => {
      const wanted = new URLSearchParams(window.location.search).get('platform')
      if (wanted && !PLATFORMS.some(p => p.id === wanted)) {
        setUnavailablePlatform(wanted)
      } else {
        setUnavailablePlatform(null)
        setActiveTab(wanted || 'lms')
      }
      setCatalogReady(true)
    }
    readPlatform()
    window.addEventListener('popstate', readPlatform)
    return () => window.removeEventListener('popstate', readPlatform)
  }, [])

  function selectPlatform(id: string) {
    if (!PLATFORMS.some(p => p.id === id)) return
    setUnavailablePlatform(null)
    setActiveTab(id)
    setCatalogReady(true)
    const url = new URL(window.location.href)
    url.searchParams.set('platform', id)
    window.history.replaceState(null, '', url)
  }

  // A native dialog keeps the mobile selector in the top layer, with keyboard
  // focus containment, Escape handling and focus restoration.
  const [sheetOpen, setSheetOpen] = useState(false)
  const [pickerOpen, setPickerOpen] = useState(false)
  const sheetRef = useRef<HTMLDialogElement>(null)
  const sheetTriggerRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!sheetOpen) return
    const dialog = sheetRef.current
    const trigger = sheetTriggerRef.current
    dialog?.showModal()
    const selected = dialog?.querySelector<HTMLButtonElement>('[aria-current="true"]')
    const firstOption = dialog?.querySelector<HTMLButtonElement>('[data-platform-option]')
    const focusTarget = selected ?? firstOption
    focusTarget?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const desktop = matchMedia('(min-width: 768px)')
    const onDesktop = (event: MediaQueryListEvent) => { if (event.matches) setSheetOpen(false) }
    desktop.addEventListener('change', onDesktop)
    return () => {
      desktop.removeEventListener('change', onDesktop)
      dialog?.close()
      document.body.style.overflow = prev
      if (trigger?.getClientRects().length) trigger.focus({ preventScroll: true })
      else document.getElementById(`tab-${activeTab}`)?.focus({ preventScroll: true })
    }
  }, [activeTab, sheetOpen])

  // Mobile: kartu jadi carousel snap-scroll. Lacak kartu aktif untuk dot indikator,
  // dan reset ke kartu pertama saat ganti tab/platform.
  const cardsRef = useRef<HTMLDivElement>(null)
  const [activeCard, setActiveCard] = useState(0)
  function onCardsScroll() {
    const el = cardsRef.current
    const first = el?.firstElementChild as HTMLElement | null
    if (!el || !first) return
    const step = first.offsetWidth + 16 // lebar kartu + gap-4
    setActiveCard(Math.round(el.scrollLeft / step))
  }
  useEffect(() => {
    cardsRef.current?.scrollTo({ left: 0 })
    setActiveCard(0)
  }, [activeTab, showCommercialPlans])

  return (
    <V43Shell page="pricing" externalOverlayOpen={sheetOpen || pickerOpen}>
      <main id="main-content" tabIndex={-1} className="pricing-page">
      <div className="container pricing-content">
        <nav className="pricing-customer-access" aria-label="Akses pelanggan">
          <button type="button" className="nav-pill" onClick={() => setPickerOpen(true)} aria-haspopup="dialog">Masuk Pelanggan</button>
          <a className="nav-pill" href={`${WB_URL}/track`}>Lacak pesanan →</a>
          <a className="nav-pill consultation" href={waLink('Halo Webzoka, saya ingin lihat demo sistem untuk bisnis saya.')} target="_blank" rel="noopener noreferrer">Konsultasi Gratis</a>
        </nav>
        <PortalPickerModal isOpen={pickerOpen} onClose={() => setPickerOpen(false)} />
        {/* Breadcrumb / Back Button */}
        <div className="mb-8 animate-fade-in">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors group"
          >
            <div className="w-11 h-11 rounded-full bg-white border border-black/5 flex items-center justify-center group-hover:bg-blue-50 group-hover:border-blue-100 transition-all shadow-sm">
              <ArrowRight size={14} className="rotate-180" />
            </div>
            Kembali ke Beranda
          </Link>
        </div>

        {/* Header */}
        <div className="pricing-hero text-center mb-10 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-[11px] font-bold px-4 py-1.5 rounded-full mb-5 border border-green-100">
            <Check size={13} strokeWidth={3} aria-hidden="true" /> Fokus awal: LMS dan Stock
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight sf-display-heavy">
            Portal <span className="text-blue-600">LMS dan Stock</span> untuk Kerja Tim
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto font-medium">
            Fokus penawaran awal kami adalah LMS dan Stock. Pilih Portal untuk membahas paket, kebutuhan tim, dan kesiapan aktivasi.
          </p>
        </div>

        {/* Platform Switcher */}
        <div className="text-center mb-5">
          <p className="text-sm font-bold text-gray-400">Pilih LMS atau Stock:</p>
        </div>
        {/* Desktop: grid penuh. Mobile: dirampingkan jadi tombol + bottom-sheet di bawah. */}
        <div role="tablist" aria-label="Pilih platform" className="pricing-tabs hidden md:flex md:flex-wrap md:justify-center gap-2 mb-4" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
          {PLATFORMS.map(p => {
            const isActive = showCommercialPlans && activeTab === p.id
            return (
            <button
              key={p.id}
              id={`tab-${p.id}`}
              role="tab"
              aria-selected={isActive}
              aria-controls={isActive ? `tabpanel-${p.id}` : undefined}
              tabIndex={isActive || (!showCommercialPlans && p.id === 'lms') ? 0 : -1}
              onClick={() => selectPlatform(p.id)}
              onKeyDown={(event) => {
                const index = PLATFORMS.findIndex(platform => platform.id === p.id)
                const next = event.key === 'Home' ? 0 : event.key === 'End' ? PLATFORMS.length - 1 : event.key === 'ArrowRight' ? (index + 1) % PLATFORMS.length : event.key === 'ArrowLeft' ? (index - 1 + PLATFORMS.length) % PLATFORMS.length : null
                if (next === null) return
                event.preventDefault()
                selectPlatform(PLATFORMS[next].id)
                document.getElementById(`tab-${PLATFORMS[next].id}`)?.focus()
              }}
              className={`flex flex-col items-start justify-center text-left h-full min-h-[64px] px-4 py-3 rounded-2xl border font-bold text-sm transition-all md:basis-[calc(33.333%-6px)] lg:basis-[calc(20%-6px)] md:grow-0 md:shrink-0 ${
                isActive
                ? 'bg-blue-600 text-white border-blue-600 shadow-lg ring-2 ring-blue-200'
                : 'bg-white text-gray-700 border-gray-100 hover:bg-gray-50 hover:border-gray-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <p.icon size={16} className="shrink-0" /> {p.name}
              </div>
              <span className={`text-xs mt-0.5 ${isActive ? 'text-blue-100' : 'text-gray-500'}`}>{p.subtitle}</span>
            </button>
            )
          })}
        </div>

        {/* Mobile: tombol trigger menampilkan portal terpilih → buka bottom-sheet */}
        <button
          ref={sheetTriggerRef}
          id="pricing-portal-trigger"
          type="button"
          onClick={() => setSheetOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={sheetOpen}
          aria-controls="pricing-portal-sheet"
          className="pricing-portal-trigger md:hidden w-full flex items-center gap-3 text-left px-4 py-3.5 mb-4 rounded-2xl border border-gray-200 bg-white shadow-sm font-bold text-sm active:scale-[0.98] transition-transform"
        >
          <span className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <currentPlatform.icon size={18} />
          </span>
          <span className="flex-1 min-w-0">
            <span className="block text-gray-900 truncate">{showCommercialPlans ? currentPlatform.name : 'Pilih LMS atau Stock'}</span>
            <span className="block text-xs font-medium text-gray-500 truncate">{showCommercialPlans ? currentPlatform.subtitle : 'Fokus penawaran awal Webzoka'}</span>
          </span>
          <ChevronDown size={18} className={`shrink-0 text-gray-400 transition-transform duration-300 ${sheetOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Bottom-sheet pemilih portal (mobile only) */}
        {sheetOpen && (
            <dialog
              ref={sheetRef}
              id="pricing-portal-sheet"
              aria-label="Pilih platform"
              className="pricing-portal-sheet bg-white rounded-t-3xl pb-[env(safe-area-inset-bottom)]"
              onCancel={(event) => { event.preventDefault(); setSheetOpen(false) }}
              onClick={(event) => { if (event.target === event.currentTarget) {
                const bounds = event.currentTarget.getBoundingClientRect()
                if (event.clientY < bounds.top || event.clientY > bounds.bottom) setSheetOpen(false)
              } }}
            >
              <div className="pt-3 flex justify-center shrink-0">
                <span className="h-1.5 w-10 rounded-full bg-gray-200" />
              </div>
              <div className="flex items-center justify-between px-5 pt-2 pb-3 shrink-0">
                <p className="text-sm font-black text-gray-900">Pilih portal</p>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="Tutup"
                  className="w-11 h-11 -mr-1 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="overflow-y-auto px-3 pb-4 space-y-1.5">
                {PLATFORMS.map(p => {
                  const isActive = showCommercialPlans && activeTab === p.id
                  return (
                    <button
                      key={p.id}
                      type="button"
                      aria-current={isActive ? 'true' : undefined}
                      data-platform-option={p.id}
                      onClick={() => { selectPlatform(p.id); setSheetOpen(false) }}
                      className={`w-full flex items-center gap-3 text-left px-3 py-3 rounded-2xl border transition-colors ${
                        isActive ? 'bg-blue-50 border-blue-200' : 'bg-white border-transparent hover:bg-gray-50'
                      }`}
                    >
                      <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${isActive ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                        <p.icon size={18} />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className={`block text-sm font-bold truncate ${isActive ? 'text-blue-700' : 'text-gray-900'}`}>{p.name}</span>
                        <span className="block text-xs font-medium text-gray-500 truncate">{p.subtitle}</span>
                      </span>
                      {isActive && <Check size={18} className="shrink-0 text-blue-600" strokeWidth={3} />}
                    </button>
                  )
                })}
              </div>
            </dialog>
        )}
        <div className="text-center mb-12">
          <a
            href="https://wa.me/6281296917963?text=Halo%20Webzoka%2C%20saya%20tidak%20yakin%20platform%20mana%20yang%20cocok%20untuk%20bisnis%20saya."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 min-w-11 items-center text-sm text-[#0071E3] font-bold hover:underline"
          >
            Tidak yakin pilih yang mana? Chat tim kami →
          </a>
        </div>

        {!catalogReady && (
          <p role="status" className="mb-8 text-center text-sm text-gray-600">Memuat pilihan Portal…</p>
        )}
        {catalogReady && !platformAvailable && unavailablePlatform === null && (
          <p role="status" className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-center text-sm text-gray-700">Daftar paket belum dapat dimuat. Hubungi tim kami untuk konfirmasi harga dan ketersediaan layanan.</p>
        )}
        {unavailablePlatform !== null && (
          <section aria-labelledby="unavailable-portal-title" role="status" className="mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 md:p-6">
            <h2 id="unavailable-portal-title" className="text-lg font-bold text-gray-900">
              {developmentPlatform ? developmentPlatform.name + ' — Dalam Pengembangan' : 'Pilihan Portal tidak tersedia'}
            </h2>
            <p className="mt-3 text-sm text-gray-700 leading-relaxed">
              {developmentPlatform
                ? 'Portal ini belum ditawarkan untuk langganan baru. Harga, trial, dan pendaftaran belum tersedia di katalog publik.'
                : 'Pilih LMS atau Stock untuk melihat paket yang ditawarkan di katalog publik.'}
            </p>
            <p className="mt-3 text-sm text-gray-700 leading-relaxed">Paket LMS atau Stock hanya tampil setelah kamu memilihnya. Pelanggan yang sudah memakai Portal tetap dapat masuk melalui Masuk Pelanggan.</p>
          </section>
        )}

        {showCommercialPlans && (
        <>
        {/* Demo link — once per platform */}
        {currentPlatform.demoUrl && (
          <div className="text-center mb-8">
            <Link
              href={currentPlatform.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl border border-blue-100 bg-white text-blue-600 font-bold text-sm hover:bg-blue-50 transition-all group/demo"
            >
              Lihat demo {currentPlatform.name}
              <ExternalLink size={14} className="group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        )}

        {/* Toggle Bulanan / Tahunan */}
        {!basicPro && <div className="flex items-center justify-center mb-8">
          <div className="pricing-billing-toggle inline-flex items-center gap-1 rounded-full border border-gray-200 bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setBillingPeriod('monthly')}
              aria-pressed={billingPeriod === 'monthly'}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                billingPeriod === 'monthly' ? 'bg-blue-600 text-white shadow' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Bulanan
            </button>
            <button
              type="button"
              onClick={() => setBillingPeriod('yearly')}
              aria-pressed={billingPeriod === 'yearly'}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all inline-flex items-center gap-1.5 ${
                billingPeriod === 'yearly' ? 'bg-blue-600 text-white shadow' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Tahunan
            </button>
          </div>
        </div>}

        {/* Pricing Cards */}
        <div
          ref={cardsRef}
          onScroll={onCardsScroll}
          role="tabpanel"
          id={`tabpanel-${currentPlatform.id}`}
          aria-label={`Paket ${currentPlatform.name}`}
          className={`pricing-cards flex md:grid grid-cols-1 snap-x snap-mandatory overflow-x-auto md:overflow-visible scroll-px-4 gap-4 md:gap-6 lg:gap-8 -mx-4 px-4 md:mx-0 md:px-0 pt-5 md:pt-0 pb-2 md:pb-0 mb-4 md:mb-20 items-stretch [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            currentPlatform.plans.length >= 4 ? 'md:grid-cols-2 lg:grid-cols-4' : currentPlatform.plans.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
          }`}>
          {currentPlatform.plans.map((plan) => {
            // Both products use the validated Core snapshot. New offers have no annual price.
            const monthlyPrice = basicPro ? plan.price : resolvePrice(currentPlatform.id, plan.tier, plan.price, 'monthly', priceMap)
            const yearlyPrice = basicPro ? 0 : resolvePrice(currentPlatform.id, plan.tier, plan.priceYearly ?? 0, 'yearly', priceMap)
            // Kartu Trial selalu gratis (jangan kena map resolvePrice → harga live).
            const price = plan.isTrial ? 0 : (displayPeriod === 'yearly' ? yearlyPrice : monthlyPrice)
            // Unverified trial destinations use consultation until Preview verification is available.
            const isFreeCta = plan.isTrial === true && currentPlatform.trialVerified === true
            // Tier tampilan → tier Core (enum), seragam semua portal:
            // Starter→starter, Growth→pro, Pro→enterprise.
            const coreTier = coreTierOf(plan.tier)
            const chatHref = `https://wa.me/6281296917963?text=${encodeURIComponent(plan.isTrial
              ? `Halo Webzoka, saya ingin konsultasi trial ${currentPlatform.name}.`
              : `Halo Webzoka, saya ingin ${catalog.mode === 'stock-rollout' && activeTab === 'stock' ? 'membahas' : 'berlangganan'} ${currentPlatform.name} paket ${plan.tier} (${displayPeriod === 'yearly' ? 'tahunan' : 'bulanan'}).`)}`
            const stockBasic = activeTab === 'stock' && plan.tier === 'Basic' &&
              (catalog.mode === 'stock-rollout' || catalog.mode === 'basic-pro')
              ? catalog.offers?.find(offer => offer.platform === 'stock' && offer.publicTier === 'basic')
              : undefined
            const ctaHref = stockBasic
              ? 'https://hub.webzoka.com/checkout/stock?plan=' + stockBasic.id
              : isFreeCta ? currentPlatform.registerUrl : chatHref
            const ctaLabel = stockBasic ? 'Lanjut ke checkout Basic' : isFreeCta
              ? (plan.cta ?? 'Mulai Trial')
              : plan.isTrial ? 'Chat untuk konsultasi trial' : catalog.mode === 'stock-rollout' && activeTab === 'stock' ? 'Konsultasikan paket' : 'Chat untuk berlangganan'
            return (
            <div
              key={plan.tier}
              className={`pricing-card ${plan.popular ? 'is-popular' : ''} relative bg-white rounded-3xl p-5 md:p-6 border-2 transition-all flex flex-col snap-start shrink-0 w-[80%] sm:w-[56%] md:w-auto ${
                plan.popular ? 'border-blue-600 shadow-2xl shadow-blue-100 ring-4 ring-blue-50' : 'border-black/[0.03] shadow-sm'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wide flex items-center gap-1 shadow-lg">
                  <Sparkles size={12} /> Paling Populer
                </div>
              )}
              <div className="mb-5 md:mb-6">
                <p className="pricing-tier text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3">{plan.tier}</p>
                {plan.desc && (
                  <p className="text-sm text-gray-500 font-medium mb-3 leading-snug text-pretty">{plan.desc}</p>
                )}
                <div className="flex flex-wrap items-baseline gap-x-1.5">
                  <span className="pricing-amount text-2xl md:text-3xl font-black text-gray-900 sf-display-heavy tabular-nums whitespace-nowrap">
                    {plan.isTrial && !isFreeCta ? 'Konsultasi trial' : price === 0 ? 'Gratis' : `Rp ${price.toLocaleString('id-ID')}`}
                  </span>
                  {price !== 0 && (
                    <span className="text-gray-400 text-sm font-medium">/{displayPeriod === 'yearly' ? 'tahun' : 'bulan'}</span>
                  )}
                </div>
                {displayPeriod === 'yearly' && price !== 0 && (
                  <p className="mt-1.5 text-xs font-bold text-green-600">
                    ≈ Rp {Math.round(price / 12).toLocaleString('id-ID')}/bln
                  </p>
                )}
                {plan.promo && (
                  <div className="mt-3 inline-flex items-center rounded-lg bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1.5 border border-blue-100">
                    {plan.promo}
                  </div>
                )}
                {/* Badge promo kampanye — hanya tier yg dikampanyekan (Pro), Bulanan,
                    saat kampanye aktif. Diskon nyata diterapkan di checkout. */}
                {!basicPro && campaign?.active && billingPeriod === 'monthly' && coreTier === campaign.tier && (
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-green-50 text-green-700 text-xs font-bold px-3 py-1.5 border border-green-100">
                    <Sparkles size={12} /> Hemat {campaign.discountPct}% — {campaign.months} bulan pertama
                  </div>
                )}
              </div>

              <div className="space-y-2.5 md:space-y-3 mb-6 md:mb-8 flex-1">
                {plan.feat.map(f => (
                  <div key={f} className="flex items-center gap-3 text-sm text-gray-600 font-bold">
                    <div className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    {f}
                  </div>
                ))}
              </div>

              <div className="mt-auto">
                {activeTab === 'stock' && plan.tier === 'Pro' ? (
                  <p className="py-4 text-center font-semibold">Pro belum tersedia</p>
                ) : <Link
                  href={ctaHref}
                  className={`pricing-plan-cta w-full py-3.5 md:py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.96] text-sm ${
                    plan.popular
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200'
                    : isFreeCta
                      ? 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                      : 'bg-gray-900 text-white hover:bg-black'
                  }`}
                >
                  {ctaLabel} <ArrowRight size={16} />
                </Link>}
              </div>
            </div>
            )
          })}
        </div>

        {basicPro && <p className="mb-8 text-center text-sm text-gray-600">{currentPlatform.id === 'stock' ? 'Stock menyediakan trial 14 hari. ' : 'Ingin mencoba terlebih dahulu? '}<a className="inline-flex min-h-11 items-center font-semibold text-blue-600 underline" href={waLink(`Halo Webzoka, saya ingin membahas ketersediaan dan ketentuan trial ${currentPlatform.name}.`)}>Diskusikan ketersediaan trial bersama tim kami.</a></p>}

        {/* Dot indikator + hint geser — mobile only */}
        <div className="pricing-carousel-controls md:hidden flex flex-col items-center gap-2 mb-10 -mt-1">
          <div className="flex items-center gap-1.5">
            {currentPlatform.plans.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Lihat paket ${currentPlatform.plans[i].tier}`}
                aria-pressed={i === activeCard}
                onClick={() => {
                  const el = cardsRef.current
                  const card = el?.children[i] as HTMLElement | undefined
                  if (el && card) el.scrollTo({ left: card.offsetLeft - (el.firstElementChild as HTMLElement).offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
                }}
                className="w-11 h-11 flex items-center justify-center"
              ><span className={`h-1.5 rounded-full transition-all duration-300 ${i === activeCard ? 'w-5 bg-blue-600' : 'w-1.5 bg-gray-300'}`} /></button>
            ))}
          </div>
          <p className="text-[11px] font-medium text-gray-400">Geser untuk lihat paket lain →</p>
        </div>

        {/* Contextual notes per platform */}
        <div className="mb-12 space-y-2 text-center">
          {activeTab === 'lms' && (
            <p className="inline-flex items-start justify-center gap-2 text-sm text-gray-500">
              <FolderOpen size={15} className="mt-0.5 shrink-0 text-gray-500" />
              <span><span className="font-semibold text-gray-700">Format konten yang didukung:</span> Video, PDF, Quiz, Tugas, Live Zoom — semua bisa diupload dari dashboard.</span>
            </p>
          )}
          {activeTab === 'stock' && (
            <p className="inline-flex items-start justify-center gap-2 text-sm text-gray-500">
              <Package size={15} className="mt-0.5 shrink-0 text-gray-500" />
              <span><span className="font-semibold text-gray-700">Fitur Stock mengikuti paket yang dipilih.</span> Bandingkan cakupan pesanan, stok, pembelian, dan keuangan sebelum membahas langganan.</span>
            </p>
          )}
          <p className="inline-flex items-start justify-center gap-2 text-sm text-gray-500">
            <Lightbulb size={15} className="mt-0.5 shrink-0 text-gray-500" />
            <span><span className="font-medium text-gray-700">Harga berlaku untuk 1 akun bisnis.</span>{' '}
            Punya lebih dari 1 cabang?{' '}
            <a
              href="https://wa.me/6281296917963?text=Saya%20ingin%20tanya%20soal%20paket%20multi-cabang%20Webzoka"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 min-w-11 items-center text-[#0071E3] font-bold hover:underline"
            >
              Tanyakan paket bundle →
            </a>
            </span>
          </p>
        </div>

        {/* Feature comparison table — data-driven, hanya untuk portal yg punya featureMatrix
            (gating tier-nya sudah ditegakkan app; saat ini Stock). */}
        {currentPlatform.featureMatrix && (
          <div className="pricing-feature-matrix mb-16 md:mb-20">
            <div className="text-center mb-8 md:mb-10">
              <h2 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight sf-display-heavy text-balance">
                Fitur lengkap tiap paket
              </h2>
              <p className="text-gray-500 text-sm md:text-base font-medium max-w-md mx-auto mt-3 text-pretty">
                Semua paket berjalan di portal yang sama — kamu hanya membuka modul sesuai kebutuhan.
              </p>
            </div>
            <div className="overflow-hidden rounded-3xl border border-black/[0.04] bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px]">
                  <thead>
                    <tr className="border-b border-black/5 bg-gray-50/70">
                      <th scope="col" className="px-5 md:px-6 py-4 text-left text-xs font-black uppercase tracking-widest text-gray-500 w-1/2">Modul / Fitur</th>
                      {currentPlatform.featureMatrix.cols.map((c) => {
                        const popular = currentPlatform.plans.find(p => p.tier === c)?.popular
                        return (
                          <th key={c} scope="col" className={`px-4 py-4 text-center text-xs font-black uppercase tracking-widest ${popular ? 'text-blue-600' : 'text-gray-600'}`}>{c}</th>
                        )
                      })}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.04]">
                    {currentPlatform.featureMatrix.rows.map((row) => (
                      <tr key={row.label} className="hover:bg-gray-50/50 transition-colors">
                        <th scope="row" className="px-5 md:px-6 py-3.5 text-left text-sm font-bold text-gray-600">{row.label}</th>
                        {row.tiers.map((v, i) => (
                          <td key={i} className="px-4 py-3.5 text-center">
                            {typeof v === 'boolean' ? (
                              v ? (
                                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 border border-blue-100 mx-auto" aria-label="termasuk">
                                  <Check className="h-3 w-3 text-blue-600" strokeWidth={3} />
                                </span>
                              ) : (
                                <span className="text-gray-300 font-bold" aria-label="tidak termasuk">—</span>
                              )
                            ) : (
                              <span className="text-sm font-black text-gray-700 tabular-nums">{v}</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {currentPlatform.featureMatrix.note && (
                <div className="px-5 md:px-6 py-4 border-t border-black/5 text-center">
                  <p className="text-xs text-gray-500 font-medium text-pretty">{currentPlatform.featureMatrix.note}</p>
                </div>
              )}
            </div>
          </div>
        )}

        </>
        )}

        <section aria-labelledby="development-portals-title" className="mb-12 rounded-2xl border border-gray-200 bg-gray-50 p-5 md:p-6">
          <h2 id="development-portals-title" className="text-xl font-bold text-gray-900">Dalam Pengembangan</h2>
          <p className="mt-3 text-sm text-gray-700 leading-relaxed">Portal berikut belum ditawarkan untuk langganan baru. Pelanggan yang sudah memakai layanan tetap dapat masuk melalui Masuk Pelanggan.</p>
          <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DEVELOPMENT_PLATFORMS.map(p => (
              <li key={p.id} className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
                <p.icon size={20} className="mt-0.5 shrink-0 text-gray-600" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-gray-900">{p.name}</h3>
                  <p className="mt-1 text-sm text-gray-700">Dalam Pengembangan</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <div className="pricing-faq py-14 md:py-20 border-t border-black/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[12px] font-bold uppercase tracking-widest text-[#0071E3] mb-3">FAQ</p>
            <h2 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight sf-display-heavy text-balance">
              Pertanyaan Sebelum Berlangganan
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 items-start">
            {[
              {
                q: 'Bagaimana mengetahui ketentuan trial LMS atau Stock?',
                a: 'Hubungi tim kami untuk membahas ketersediaan, durasi, dan cakupan trial sebelum aktivasi.',
              },
              {
                q: 'Apakah bisa upgrade atau downgrade paket?',
                a: 'Hubungi tim kami untuk membahas perubahan paket, cakupan fitur, dan ketentuan yang berlaku sebelum memberi konfirmasi.',
              },
              {
                q: 'Bagaimana cara pembayaran langganan?',
                a: 'Hubungi tim kami untuk memilih paket dan periode langganan. Metode serta instruksi pembayaran yang tersedia diinformasikan sebelum pembayaran dilakukan.',
              },
              {
                q: 'Apa yang perlu dibahas sebelum berhenti berlangganan?',
                a: 'Hubungi tim kami untuk mengonfirmasi akses, ekspor data, dan ketentuan layanan yang berlaku.',
              },
              {
                q: 'Apakah portal ini bisa dipakai bersamaan dengan website?',
                a: 'Website Managed Service dan Portal SaaS dapat dibahas sebagai solusi gabungan. Kebutuhan integrasi dan scope dikonfirmasi melalui konsultasi.',
              },
              {
                q: 'Portal apa yang menjadi fokus penawaran awal?',
                a: 'LMS dan Stock. Klinik, Farmasi, Travel & Rental, serta Laundry berstatus Dalam Pengembangan dan belum ditawarkan untuk langganan baru.',
              },
            ].map((faq, i) => (
              <details key={i} className="group bg-[#F5F5F7] rounded-2xl px-5 py-4 md:px-6 md:py-5 border border-black/[0.03] [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between gap-3 cursor-pointer list-none text-[15px] md:text-base font-bold text-gray-900">
                  <span className="text-pretty">{faq.q}</span>
                  <ChevronDown size={18} className="shrink-0 text-gray-400 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-gray-500 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
          <div className="text-center mt-10">
            <p className="text-sm text-gray-500 font-medium">
              Pertanyaan lain?{' '}
              <a
                href="https://wa.me/6281296917963?text=Halo%20Webzoka%2C%20saya%20punya%20pertanyaan%20soal%20langganan."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center text-[#0071E3] font-bold hover:underline"
              >
                Chat tim kami
              </a>
            </p>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center md:text-left">
           {[
             { t: 'Konfirmasi Sebelum Aktivasi', d: 'Bahas kebutuhan, cakupan paket, biaya, dan kesiapan aktivasi LMS atau Stock bersama tim kami.' },
             { t: 'Update Otomatis', d: 'Sistem selalu ter-update — fitur baru dan patch keamanan masuk sendiri. kamu tidak perlu urus apapun.' },
             { t: 'Pengamanan Data', d: 'Webzoka menerapkan langkah pengamanan teknis dan organisasi yang wajar sesuai jenis layanan yang digunakan.' },
           ].map(item => (
             <div key={item.t} className="group">
               <h2 className="pricing-assurance-title font-black text-gray-900 mb-3 uppercase text-xs tracking-widest border-l-4 border-blue-600 pl-4">{item.t}</h2>
               <p className="text-sm text-gray-500 leading-relaxed font-medium">{item.d}</p>
             </div>
           ))}
        </div>
      </div>
      </main>
    </V43Shell>
  )
}
