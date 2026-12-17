'use client'

import Image from 'next/image'

import {
  useEffect,
  useRef,
  useState,
  useCallback,
  type KeyboardEvent,
  type MouseEvent,
} from 'react'
import Link from 'next/link'
import type { PublicOffer } from '@/app/pricing/catalog'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Menu,
  Pause,
  Play,
  X,
} from 'lucide-react'
import { waLink } from '@/constants/site'

const HUB_URL = 'https://hub.webzoka.com'
const PORTFOLIO_PATH = '/karya/'

const NAV_ITEMS = [
  { label: 'Produk', href: '#produk', dropdownId: 'produk' as const, isRoute: false },
  { label: 'Layanan', href: '#layanan', dropdownId: 'layanan' as const, isRoute: false },
  { label: 'Portofolio', href: PORTFOLIO_PATH, dropdownId: null, isRoute: true },
  { label: 'Harga', href: '#harga', dropdownId: null, isRoute: false },
] as const

type NavDropdownId = 'produk' | 'layanan'

const NAV_DROPDOWNS: Record<
  NavDropdownId,
  {
    width: number
    items: {
      label: string
      desc: string
      href: string
      external?: boolean
      comingSoon?: boolean
    }[]
  }
> = {
  produk: {
    width: 300,
    items: [
      {
        label: 'Webzoka Stock',
        desc: 'Portal operasional & persediaan siap pakai',
        href: '#produk',
      },
    ],
  },
  layanan: {
    width: 310,
    items: [
      {
        label: 'Pengembangan Website Bisnis',
        desc: 'Company profile, landing page, & situs konversi',
        href: '#layanan',
      },
      {
        label: 'Sistem & Aplikasi Custom',
        desc: 'Portal internal mengikuti alur kerja tim Anda',
        href: '#layanan',
      },
      {
        label: 'Platform Pembelajaran (LMS)',
        desc: 'Sistem belajar daring khusus lembaga/akademi',
        href: '#layanan',
      },
      {
        label: 'Konsultasi Proyek',
        desc: 'Diskusikan ruang lingkup & kebutuhan bisnis',
        href: '#kontak',
      },
    ],
  },
}

type HeroTrack = 'stock' | 'custom'

const HERO_TRACKS: Record<
  HeroTrack,
  {
    eyebrow: string
    title: string
    summary: string
    points: string[]
    ctaLabel: string
    ctaHref: string
    external?: boolean
  }
> = {
  stock: {
    eyebrow: '01 / PRODUK SIAP PAKAI',
    title: 'Webzoka Stock',
    summary:
      'Portal operasional untuk pesanan, stok, lot, opname, laporan keuangan, dan piutang dalam satu ruang kerja.',
    points: [
      'Akses terpusat lewat Customer Hub',
      'Tersedia Trial, Basic, dan Pro',
      'Siap dipakai tim operasional harian',
    ],
    ctaLabel: 'Buka Customer Hub',
    ctaHref: HUB_URL,
    external: true,
  },
  custom: {
    eyebrow: '02 / PENGEMBANGAN KHUSUS',
    title: 'Website & Sistem Custom',
    summary:
      'Pengembangan website bisnis, aplikasi operasional, hingga platform LMS yang menyesuaikan proses kerja perusahaan Anda.',
    points: [
      'Arsitektur mengikuti alur bisnis aktual',
      'Pengalaman nyata pada ekosistem JapanArena',
      'Pendampingan dari pemetaan hingga serah terima',
    ],
    ctaLabel: 'Diskusikan Ruang Lingkup',
    ctaHref: '#kontak',
    external: false,
  },
}

const STOCK_HOTSPOTS = [
  {
    id: 'summary',
    label: 'Ringkasan Harian',
    x: '27%',
    y: '34%',
    title: 'Indikator utama langsung terbaca saat login',
    desc: 'Omzet hari ini, pesanan harian, stok menipis, dan antrean pengiriman tersaji dalam satu layar pembuka.',
  },
  {
    id: 'trend',
    label: 'Tren & Peringatan Stok',
    x: '54%',
    y: '66%',
    title: 'Pantau grafik omzet 14 hari & kondisi stok',
    desc: 'Perbandingan tren omzet/pesanan berdampingan langsung dengan panel peringatan stok yang perlu perhatian.',
  },
  {
    id: 'hub',
    label: 'Akses Cepat & Paket',
    x: '85%',
    y: '14%',
    title: 'Tindakan cepat dan integrasi Customer Hub',
    desc: 'Tombol Terima Barang, Pesanan Manual, dan pengelolaan paket langganan terhubung langsung ke akun perusahaan.',
  },
] as const

const STOCK_MODULES = [
  {
    id: 'dashboard',
    route: 'stock.webzoka.com / dashboard',
    index: '01',
    name: 'Ringkasan & Pesanan',
    shortLabel: 'Ringkasan',
    shortDesc: 'Pantau omzet harian, pesanan masuk, antrean kirim, dan aksi operasional cepat.',
    detail:
      'Layar utama menyatukan indikator pesanan hari ini, tren 14 hari terakhir, status antrean pengiriman, serta tombol cepat Terima Barang dan Pesanan Manual.',
    image: '/images/prototype-agy/stock/01-dashboard.jpg',
    width: 1902,
    height: 911,
    highlights: ['Indikator omzet & pesanan', 'Aksi cepat Terima Barang', 'Pantauan antrean kirim'],
    availability: 'Tersedia di Trial, Basic, dan Pro',
  },
  {
    id: 'stok-lot',
    route: 'stock.webzoka.com / stok-lot',
    index: '02',
    name: 'Stok & Lot Batch',
    shortLabel: 'Stok & Lot',
    shortDesc: 'Lacak persediaan per nomor lot, stok menipis, dan produk mendekati kedaluwarsa.',
    detail:
      'Kelola seluruh batch barang dengan filter status Semua, Menipis, Mendekati Kedaluwarsa, dan Telah Kedaluwarsa agar kebutuhan restock terdeteksi lebih awal.',
    image: '/images/prototype-agy/stock/03-stock.jpg',
    width: 1902,
    height: 912,
    highlights: ['Pelacakan nomor batch lot', 'Filter mendekati expired', 'Indikator produk perlu restock'],
    availability: 'Tersedia di Trial, Basic, dan Pro',
  },
  {
    id: 'laporan-keuangan',
    route: 'stock.webzoka.com / laporan-keuangan',
    index: '03',
    name: 'Laporan Keuangan',
    shortLabel: 'Keuangan',
    shortDesc: 'Rekap pendapatan diakui, HPP terjual (COGS), laba operasional, dan ekspor laporan.',
    detail:
      'Sajikan perhitungan pendapatan pesanan selesai, HPP, penyusutan, laba operasional bersih, serta ringkasan rekonsiliasi lengkap dengan ekspor CSV dan Cetak/PDF.',
    image: '/images/prototype-agy/stock/02-finance.jpg',
    width: 1907,
    height: 907,
    highlights: ['Laba operasional & HPP', 'Ringkasan rekonsiliasi', 'Ekspor CSV & Cetak PDF'],
    availability: 'Tersedia di paket Pro',
  },
  {
    id: 'piutang',
    route: 'stock.webzoka.com / piutang',
    index: '04',
    name: 'Piutang & Nota Tempo',
    shortLabel: 'Piutang',
    shortDesc: 'Pantau nota pelanggan yang belum lunas, status jatuh tempo, dan rekap per pelanggan.',
    detail:
      'Catat total piutang berjalan, jumlah pelanggan dengan nota terbuka, peringatan lewat jatuh tempo, serta ekspor daftar nota outstanding ke CSV.',
    image: '/images/prototype-agy/stock/04-cashflow.jpg',
    width: 1912,
    height: 911,
    highlights: ['Pantauan nota jatuh tempo', 'Rekap piutang pelanggan', 'Ekspor data piutang CSV'],
    availability: 'Tersedia di paket Pro',
  },
] as const

const SERVICES = [
  {
    id: 'web',
    index: '01',
    title: 'Pengembangan Website Bisnis',
    brief: 'Company profile, landing page, dan situs layanan yang cepat serta mudah dikelola.',
    detail:
      'Dirancang untuk membantu calon pelanggan memahami penawaran bisnis Anda dengan jelas, responsif mulai dari layar ponsel 390px, tablet, hingga monitor desktop lebar.',
    waMessage: 'Halo Webzoka, saya ingin konsultasi pembuatan Website Bisnis.',
  },
  {
    id: 'custom',
    index: '02',
    title: 'Pengembangan Sistem & Aplikasi Custom',
    brief: 'Aplikasi web internal dan portal operasional sesuai prosedur kerja bisnis Anda.',
    detail:
      'Dibangun dari pemetaan alur kerja nyata seperti pencatatan transaksi, manajemen operasional, atau dashboard internal, tanpa memaksa tim menyesuaikan diri dengan fitur yang tidak dibutuhkan.',
    waMessage: 'Halo Webzoka, saya ingin konsultasi pengembangan Sistem & Aplikasi Custom.',
  },
  {
    id: 'lms-custom',
    index: '03',
    title: 'Platform Pembelajaran (Custom LMS)',
    brief: 'Sistem belajar daring khusus bagi lembaga pelatihan, sekolah, atau akademi.',
    detail:
      'Menyediakan struktur materi, evaluasi, flashcard, dan dashboard peserta sesuai kurikulum lembaga Anda. Layanan ini merupakan pengembangan proyek custom berdasarkan kebutuhan klien.',
    waMessage: 'Halo Webzoka, saya ingin konsultasi pembuatan Platform Pembelajaran (Custom LMS).',
  },
  {
    id: 'integration',
    index: '04',
    title: 'Integrasi Sistem & Alur Operasional',
    brief: 'Menghubungkan website publik, portal internal, notifikasi, dan alur pembayaran.',
    detail:
      'Mengurangi input berulang antar aplikasi dengan menyambungkan data pelanggan, pesanan, atau proses administrasi secara aman dan terukur.',
    waMessage: 'Halo Webzoka, saya ingin konsultasi Integrasi Sistem & Alur Operasional.',
  },
] as const

const WORK_STEPS = [
  {
    step: '01',
    title: 'Pahami',
    desc: 'Memetakan tujuan bisnis, alur kerja tim, dan ruang lingkup prioritas sebelum menulis kode.',
  },
  {
    step: '02',
    title: 'Rancang',
    desc: 'Menyusun struktur layar, alur pengguna, dan arsitektur data agar disepakati sejak awal.',
  },
  {
    step: '03',
    title: 'Kembangkan & Uji',
    desc: 'Membangun sistem bertahap disertai pengujian fungsi di berbagai ukuran layar perangkat.',
  },
  {
    step: '04',
    title: 'Serahkan',
    desc: 'Peluncuran terkendali, dokumentasi penggunaan, dan kesiapan dukungan setelah rilis.',
  },
] as const

const PRINCIPLES = [
  {
    title: 'Relevan',
    desc: 'Setiap fitur dan keputusan desain berangkat dari kebutuhan operasional nyata, bukan sekadar mengikuti tren.',
  },
  {
    title: 'Fungsional',
    desc: 'Mengutamakan kejelasan alur, kecepatan akses, dan kenyamanan penggunaan sehari-hari bagi tim Anda.',
  },
  {
    title: 'Dapat Berkembang',
    desc: 'Arsitektur perangkat lunak disiapkan agar mudah diperluas saat skala bisnis dan jumlah tim bertambah.',
  },
] as const

const ABOUT_MANIFESTO =
  'Webzoka adalah studio perangkat lunak dan penyedia solusi sistem yang berfokus membantu bisnis Indonesia menjalankan operasional secara lebih rapi dan terukur. Baik melalui produk siap pakai seperti Webzoka Stock maupun pengembangan sistem custom untuk klien, kami memprioritaskan kejelasan fungsi, keandalan alur kerja, dan arsitektur yang siap bertumbuh.'

const ABOUT_WORDS = ABOUT_MANIFESTO.split(' ')

const STOCK_PLANS = [
  {
    id: 'sandbox',
    index: '01',
    name: 'Trial',
    needLabel: 'Coba alur dulu',
    badge: 'Uji Coba Gratis',
    price: 'Gratis',
    period: 'akses evaluasi',
    tagline: 'Untuk mengenal antarmuka dan alur kerja sebelum berlangganan.',
    audience:
      'Cocok untuk pemilik bisnis yang ingin mencoba alur pesanan, stok, dan dashboard Webzoka Stock secara langsung.',
    operators: 'Akses evaluasi',
    ctaLabel: 'Coba Trial di Hub',
    features: [
      'Akses eksplorasi fitur inti Webzoka Stock',
      'Uji coba pencatatan produk, pesanan, dan stok',
      'Terhubung langsung dengan akun Customer Hub',
      'Tanpa biaya komitmen selama tahap evaluasi',
    ],
  },
  {
    id: 'basic',
    index: '02',
    name: 'Basic',
    needLabel: 'Operasional inti (1 operator)',
    badge: 'Operasional Inti',
    price: 'Rp149.000',
    period: 'per bulan',
    tagline: 'Untuk bisnis yang fokus merapikan pesanan dan kontrol stok harian.',
    audience:
      'Cocok untuk toko atau usaha yang dijalankan oleh 1 operator utama dan membutuhkan pencatatan pesanan serta gudang yang rapi.',
    operators: '1 akun operator aktif',
    ctaLabel: 'Pilih Paket Basic',
    features: [
      'Pesanan, katalog produk, invoice, dan label pengiriman',
      'Stok, pencatatan lot, opname, dan pemantauan kedaluwarsa',
      '1 akun operator aktif terverifikasi',
      'Aktivasi dan pengelolaan langganan lewat Customer Hub',
    ],
  },
  {
    id: 'pro',
    index: '03',
    name: 'Pro',
    needLabel: 'PO, keuangan & tim (3 operator)',
    badge: 'Kapasitas Lengkap',
    price: 'Rp359.000',
    period: 'per bulan',
    tagline: 'Untuk tim bertumbuh yang membutuhkan pengadaan dan laporan keuangan.',
    audience:
      'Cocok untuk operasional harian dengan hingga 3 operator yang perlu mengelola pemasok, purchase order, piutang, dan arus kas.',
    operators: 'Hingga 3 akun operator aktif',
    ctaLabel: 'Pilih Paket Pro',
    features: [
      'Seluruh cakupan operasional paket Basic',
      'Manajemen pemasok dan purchase order (PO)',
      'Laporan keuangan, piutang, dan pencatatan arus kas',
      'Hingga 3 akun operator aktif dalam satu workspace',
    ],
  },
] as const

const isTheaterViewport = () =>
  typeof window !== 'undefined' &&
  window.innerWidth >= 1024 &&
  window.innerHeight >= 680 &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function WebzokaPrototype({ preview = false, offers = [] }: { preview?: boolean; offers?: PublicOffer[] }) {
  const portfolioPath = preview ? '/prototype-agy/portofolio/' : PORTFOLIO_PATH
  const navigation = NAV_ITEMS.map(item =>
    item.isRoute ? { ...item, href: portfolioPath } : item
  )
  const [scrolled, setScrolled] = useState(false)
  const [pillHeader, setPillHeader] = useState(false)
  const [activeNavSection, setActiveNavSection] = useState<string>('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [heroTrack, setHeroTrack] = useState<HeroTrack>('stock')
  const [stockStageMode, setStockStageMode] = useState<'video' | 'hotspot'>('video')
  const [activeHotspot, setActiveHotspot] = useState<string>(STOCK_HOTSPOTS[0].id)
  const [activeModuleIndex, setActiveModuleIndex] = useState(0)
  const [mobilePlanId, setMobilePlanId] = useState<'sandbox' | 'basic' | 'pro'>('basic')
  const [openServiceId, setOpenServiceId] = useState<string>(SERVICES[0].id)

  // Scroll-reveal & choreography states
  const [sectionRevealed, setSectionRevealed] = useState<Record<string, boolean>>({})
  const [heroHidden, setHeroHidden] = useState(false)

  const handleSpecularMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }, [])

  // Sliding pill & antislop-style morphing dropdown shell refs for Desktop Navbar
  const topNavListRef = useRef<HTMLDivElement | null>(null)
  const pillNavListRef = useRef<HTMLDivElement | null>(null)
  const [navPill, setNavPill] = useState({ left: 0, width: 0, opacity: 0 })
  const [openDropdown, setOpenDropdown] = useState<NavDropdownId | null>(null)
  const [shellBox, setShellBox] = useState({ left: 0, width: 296, height: 0 })
  const [ddHl, setDdHl] = useState({ top: 0, height: 0, opacity: 0 })
  const ddCloseTimerRef = useRef<number | null>(null)
  const topDdPanelRefs = useRef<Record<NavDropdownId, HTMLDivElement | null>>({
    produk: null,
    layanan: null,
  })
  const pillDdPanelRefs = useRef<Record<NavDropdownId, HTMLDivElement | null>>({
    produk: null,
    layanan: null,
  })

  // Sliding rail ref for Desktop Vertical Stock Features
  const moduleListRef = useRef<HTMLDivElement | null>(null)
  const moduleBtnRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [moduleRail, setModuleRail] = useState({ top: 0, height: 0, ready: false })

  // Focus return & scroll-choreography refs
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null)
  const heroWrapRef = useRef<HTMLDivElement | null>(null)
  const curtainRef = useRef<HTMLDivElement | null>(null)
  const expandTrackRef = useRef<HTMLDivElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const featuresTrackRef = useRef<HTMLDivElement | null>(null)
  const featuresProgressRef = useRef<HTMLSpanElement | null>(null)
  const activeTabProgressRef = useRef<HTMLSpanElement | null>(null)
  const aboutSectionRef = useRef<HTMLElement | null>(null)
  const aboutWordRefs = useRef<(HTMLSpanElement | null)[]>([])
  const ctaCurtainRef = useRef<HTMLDivElement | null>(null)
  const progressBarRef = useRef<HTMLSpanElement | null>(null)
  const lastAutoModuleRef = useRef<number>(0)

  // Eagerly preload all 4 Stock module screenshots after mount for instant 0ms tab swap
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStockStageMode('hotspot')
    }
    if (window.innerWidth < 1024) {
      setOpenServiceId('')
    }
    for (const m of STOCK_MODULES) {
      const img = new window.Image()
      img.src = m.image
    }
  }, [])

  const glideToY = useCallback((targetY: number, duration = 760) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior })
      return
    }
    const startY = window.scrollY
    const distance = targetY - startY
    const startTime = performance.now()
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / duration)
      window.scrollTo({
        top: startY + distance * easeOutCubic(progress),
        behavior: 'instant' as ScrollBehavior,
      })
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [])

  const scrollToSection = useCallback(
    (href: string) => {
      if (!href.startsWith('#')) return
      const target = document.querySelector(href) as HTMLElement | null
      if (!target) return
      const headerOffset = window.innerWidth >= 768 ? 72 : 64
      const targetY =
        href === '#beranda'
          ? 0
          : Math.max(
              0,
              target.getBoundingClientRect().top + window.scrollY - headerOffset
            )
      glideToY(targetY, 800)
    },
    [glideToY]
  )

  const selectStockModule = useCallback(
    (idx: number) => {
      lastAutoModuleRef.current = idx
      setActiveModuleIndex(idx)
      if (isTheaterViewport() && featuresTrackRef.current) {
        const rect = featuresTrackRef.current.getBoundingClientRect()
        const trackTop = rect.top + window.scrollY
        const scrollable = Math.max(1, rect.height - (window.innerHeight - 68))
        // Map idx 0..3 into the active 0.06..0.94 band with comfortable dwell
        const bandP = 0.07 + ((idx + 0.25) / STOCK_MODULES.length) * 0.86
        glideToY(trackTop + bandP * scrollable - 68, 720)
      }
    },
    [glideToY]
  )

  // Zero-Lag Native Scroll + GPU-Only Scroll-Scrubbed Choreography (Desktop Theater >=1024x680)
  useEffect(() => {
    const prevScrollBehavior = document.documentElement.style.scrollBehavior
    document.documentElement.style.scrollBehavior = 'auto'

    let choreoRaf = 0
    let prevScrolled = false
    let prevPillHeader = false
    let prevActiveNav = ''
    let prevHeroHidden = false
    const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

    const navSections = ['#produk', '#harga', '#layanan'].map((id) => ({
      id,
      el: document.querySelector(id) as HTMLElement | null,
    }))

    const resetNonTheaterStyles = () => {
      if (prevHeroHidden) {
        prevHeroHidden = false
        setHeroHidden(false)
      }
      heroWrapRef.current?.style.removeProperty('--hero-p')
      stageRef.current?.style.removeProperty('--stage-p')
      ctaCurtainRef.current?.style.removeProperty('--cta-p')
      for (const span of aboutWordRefs.current) {
        if (span) span.style.opacity = '1'
      }
    }

    const updateScrollChoreography = () => {
      choreoRaf = 0
      const y = window.scrollY
      const vh = window.innerHeight || 900
      const docHeight = Math.max(1, document.documentElement.scrollHeight - vh)

      const nextScrolled = y > 12
      if (nextScrolled !== prevScrolled) {
        prevScrolled = nextScrolled
        setScrolled(nextScrolled)
      }

      const nextPillHeader =
        window.innerWidth >= 768 && (prevPillHeader ? y > 48 : y > 72)
      if (nextPillHeader !== prevPillHeader) {
        prevPillHeader = nextPillHeader
        setPillHeader(nextPillHeader)
        setOpenDropdown(null)
        setNavPill((prev) => ({ ...prev, opacity: 0 }))
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${clamp01(y / docHeight)})`
      }

      let currentActive = ''
      for (const item of navSections) {
        if (item.el && item.el.getBoundingClientRect().top <= vh * 0.36) {
          currentActive = item.id
        }
      }
      if (currentActive !== prevActiveNav) {
        prevActiveNav = currentActive
        setActiveNavSection(currentActive)
      }

      if (!isTheaterViewport()) {
        resetNonTheaterStyles()
        return
      }

      // 1. Fixed Dark Hero recede (GPU transform + opacity only)
      if (curtainRef.current && heroWrapRef.current) {
        const curtainTop = curtainRef.current.getBoundingClientRect().top
        const heroP = clamp01(1 - (curtainTop - 68) / Math.max(1, vh - 68))
        heroWrapRef.current.style.setProperty('--hero-p', heroP.toFixed(3))
        const nextHidden = heroP >= 0.995
        if (nextHidden !== prevHeroHidden) {
          prevHeroHidden = nextHidden
          setHeroHidden(nextHidden)
        }
      }

      // 2. Scroll-Scrubbed Expand Stage (Featured Product)
      if (expandTrackRef.current && stageRef.current) {
        const rect = expandTrackRef.current.getBoundingClientRect()
        const scrollable = Math.max(1, rect.height - vh * 0.55)
        const stageP = clamp01((vh * 0.55 - rect.top) / scrollable)
        stageRef.current.style.setProperty('--stage-p', stageP.toFixed(3))
      }

      // 3. Scroll-Driven Auto-Switching Stock Features (deliberate pacing + entry/exit hold buffer)
      if (featuresTrackRef.current) {
        const rect = featuresTrackRef.current.getBoundingClientRect()
        const scrollable = Math.max(1, rect.height - (vh - 68))
        const rawP = clamp01((68 - rect.top) / scrollable)
        // 6% entry hold on Module 01 and 6% exit hold on Module 04 so neither feels rushed
        const mappedP = clamp01((rawP - 0.06) / 0.88)
        if (featuresProgressRef.current) {
          featuresProgressRef.current.style.transform = `scaleX(${Math.max(0.08, rawP)})`
        }
        if (rect.top <= 100 && rect.bottom >= vh * 0.5) {
          const scaled = mappedP * STOCK_MODULES.length
          const nextIdx = Math.min(STOCK_MODULES.length - 1, Math.floor(scaled))
          const localP = nextIdx === STOCK_MODULES.length - 1 && mappedP >= 0.999
            ? 1
            : clamp01(scaled - nextIdx)
          if (activeTabProgressRef.current) {
            activeTabProgressRef.current.style.transform = `scaleX(${Math.max(0.08, localP)})`
          }
          if (nextIdx !== lastAutoModuleRef.current) {
            lastAutoModuleRef.current = nextIdx
            setActiveModuleIndex(nextIdx)
          }
        }
      }

      // 4. Word-by-Word Scroll Highlight (About Webzoka)
      if (aboutSectionRef.current) {
        const rect = aboutSectionRef.current.getBoundingClientRect()
        const aboutP = clamp01((vh * 0.82 - rect.top) / (vh * 0.58))
        const total = aboutWordRefs.current.length
        for (let i = 0; i < total; i++) {
          const span = aboutWordRefs.current[i]
          if (!span) continue
          const threshold = i / Math.max(1, total)
          const wordAlpha = clamp01((aboutP - threshold * 0.85) / 0.15)
          span.style.opacity = (0.2 + wordAlpha * 0.8).toFixed(2)
        }
      }

      // 6. Closing Cobalt Curtain Unfurl
      if (ctaCurtainRef.current) {
        const ctaTop = ctaCurtainRef.current.getBoundingClientRect().top
        const ctaP = clamp01(1 - (ctaTop - vh * 0.22) / (vh * 0.78))
        ctaCurtainRef.current.style.setProperty('--cta-p', ctaP.toFixed(3))
      }
    }

    const onScrollOrResize = () => {
      if (!choreoRaf) choreoRaf = requestAnimationFrame(updateScrollChoreography)
    }

    updateScrollChoreography()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })
    return () => {
      document.documentElement.style.scrollBehavior = prevScrollBehavior
      if (choreoRaf) cancelAnimationFrame(choreoRaf)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [])

  // IntersectionObserver for masked heading & process rail reveals
  useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll('[data-reveal-section]'))
    if (typeof IntersectionObserver === 'undefined') {
      const all: Record<string, boolean> = {}
      for (const el of revealEls) {
        const k = el.getAttribute('data-reveal-section')
        if (k) all[k] = true
      }
      setSectionRevealed(all)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const secKey = entry.target.getAttribute('data-reveal-section')
          if (secKey) {
            setSectionRevealed((prev) => ({ ...prev, [secKey]: true }))
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.14 }
    )

    for (const el of revealEls) {
      observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  // Measure active vertical rail for Desktop Stock Features (>=1024px)
  const syncModuleRail = useCallback((index: number) => {
    const btn = moduleBtnRefs.current[index]
    const list = moduleListRef.current
    if (!btn || !list || window.innerWidth < 1024) {
      setModuleRail((prev) => (prev.ready ? { ...prev, ready: false } : prev))
      return
    }
    setModuleRail({
      top: btn.offsetTop,
      height: btn.offsetHeight,
      ready: true,
    })
  }, [])

  useEffect(() => {
    syncModuleRail(activeModuleIndex)
    const onResize = () => syncModuleRail(activeModuleIndex)
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [activeModuleIndex, syncModuleRail])

  // Escape handler for Mobile Menu & Morphing Nav Dropdown
  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (openDropdown) {
        setOpenDropdown(null)
      } else if (mobileMenuOpen) {
        setMobileMenuOpen(false)
        menuTriggerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileMenuOpen, openDropdown])

  const cancelDdClose = useCallback(() => {
    if (ddCloseTimerRef.current !== null) {
      window.clearTimeout(ddCloseTimerRef.current)
      ddCloseTimerRef.current = null
    }
  }, [])

  const scheduleDdClose = useCallback(() => {
    cancelDdClose()
    ddCloseTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null)
      setDdHl((prev) => ({ ...prev, opacity: 0 }))
    }, 130)
  }, [cancelDdClose])

  const openMorphDropdown = useCallback(
    (id: NavDropdownId, triggerEl: HTMLElement, variant: 'bar' | 'pill') => {
      cancelDdClose()
      const container = variant === 'pill' ? pillNavListRef.current : topNavListRef.current
      const panel = variant === 'pill' ? pillDdPanelRefs.current[id] : topDdPanelRefs.current[id]
      if (!container || !panel) return
      const width = NAV_DROPDOWNS[id].width
      const maxLeft = Math.max(0, container.offsetWidth - width + 40)
      const idealLeft = triggerEl.offsetLeft + triggerEl.offsetWidth / 2 - width / 2
      const left = Math.max(-24, Math.min(maxLeft, idealLeft))
      setShellBox({
        left,
        width,
        height: panel.offsetHeight,
      })
      setDdHl((prev) => ({ ...prev, opacity: 0 }))
      setOpenDropdown(id)
    },
    [cancelDdClose]
  )

  const handleNavHover = (
    el: HTMLAnchorElement,
    dropdownId: NavDropdownId | null,
    variant: 'bar' | 'pill'
  ) => {
    const container = variant === 'pill' ? pillNavListRef.current : topNavListRef.current
    if (!container) return
    setNavPill({
      left: el.offsetLeft,
      width: el.offsetWidth,
      opacity: 1,
    })
    if (dropdownId) {
      openMorphDropdown(dropdownId, el, variant)
    } else {
      scheduleDdClose()
    }
  }

  const handleModuleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const total = STOCK_MODULES.length
    let next = idx
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % total
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + total) % total
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = total - 1
    else return

    e.preventDefault()
    selectStockModule(next)
    moduleBtnRefs.current[next]?.focus()
  }

  const currentHero = HERO_TRACKS[heroTrack]
  const currentHotspot =
    STOCK_HOTSPOTS.find((h) => h.id === activeHotspot) ?? STOCK_HOTSPOTS[0]
  const currentModule = STOCK_MODULES[activeModuleIndex]
  const waConsultUrl = waLink(
    'Halo tim Webzoka, saya ingin konsultasi mengenai pengembangan website atau sistem bisnis.'
  )

  const renderDesktopNav = (variant: 'bar' | 'pill') => {
    const isPill = variant === 'pill'
    const isNavActive = isPill ? pillHeader : !pillHeader
    return (
      <nav aria-label={isPill ? 'Navigasi cepat' : 'Navigasi utama'} className="hidden md:flex items-center">
        <div
          ref={isPill ? pillNavListRef : topNavListRef}
          onMouseEnter={cancelDdClose}
          onMouseLeave={() => {
            setNavPill((prev) => ({ ...prev, opacity: 0 }))
            scheduleDdClose()
          }}
          className="relative flex items-center gap-0.5 lg:gap-1"
        >
          <span
            aria-hidden="true"
            className={`wz-sliding-pill ${
              isPill
                ? 'top-0.5 bottom-0.5 bg-white/15'
                : 'top-1 bottom-1 bg-[#F4F7FB] border border-[#DCE4F0]'
            }`}
            style={{
              transform: `translateX(${navPill.left}px)`,
              width: `${navPill.width}px`,
              opacity: isNavActive ? navPill.opacity : 0,
            }}
          />
          {navigation.map((item) => {
            const isActive = activeNavSection === item.href
            const isDdOpen = isNavActive && item.dropdownId !== null && openDropdown === item.dropdownId
            if (item.isRoute) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={(e) => handleNavHover(e.currentTarget, null, variant)}
                  onFocus={(e) => handleNavHover(e.currentTarget, null, variant)}
                  className={`relative z-10 inline-flex items-center gap-1 whitespace-nowrap rounded-full transition-colors duration-200 ${
                    isPill
                      ? 'px-3.5 py-1.5 text-[13.5px] font-medium text-white/75 hover:text-white'
                      : 'px-3 lg:px-4 py-2 text-[14px] lg:text-[15px] font-medium text-[#0B1528] hover:text-[#002161]'
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              )
            }
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  setOpenDropdown(null)
                  scrollToSection(item.href)
                }}
                onMouseEnter={(e) => handleNavHover(e.currentTarget, item.dropdownId, variant)}
                onFocus={(e) => handleNavHover(e.currentTarget, item.dropdownId, variant)}
                aria-current={isActive ? 'location' : undefined}
                aria-expanded={item.dropdownId ? isDdOpen : undefined}
                className={`relative z-10 inline-flex items-center gap-1 whitespace-nowrap rounded-full transition-colors duration-200 ${
                  isPill
                    ? `px-3.5 py-1.5 text-[13.5px] ${
                        isActive
                          ? 'bg-white text-[#002161] font-semibold shadow-sm'
                          : isDdOpen
                            ? 'text-white font-semibold'
                            : 'text-white/75 hover:text-white font-medium'
                      }`
                    : `px-3 lg:px-4 py-2 text-[14px] lg:text-[15px] font-medium ${
                        isActive || isDdOpen
                          ? 'text-[#0052CC] font-semibold'
                          : 'text-[#0B1528] hover:text-[#002161]'
                      }`
                }`}
              >
                <span>{item.label}</span>
                {item.dropdownId && (
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                      isDdOpen ? 'rotate-180 opacity-100' : ''
                    }`}
                    aria-hidden="true"
                  />
                )}
              </a>
            )
          })}

          {/* Single Morphing Dropdown Shell (antislop.ai.id nav-shell.css pattern) */}
          <div
            data-open={isNavActive && openDropdown ? 'true' : 'false'}
            onMouseEnter={cancelDdClose}
            onMouseLeave={scheduleDdClose}
            className="wz-nav-shell"
            style={{
              left: `${shellBox.left}px`,
              width: `${shellBox.width}px`,
              height: `${shellBox.height}px`,
            }}
          >
            <div
              aria-hidden="true"
              className="wz-dd-hl"
              style={{
                transform: `translateY(${ddHl.top}px)`,
                height: `${ddHl.height}px`,
                opacity: ddHl.opacity,
              }}
            />
            {(['produk', 'layanan'] as const).map((ddId) => {
              const active = isNavActive && openDropdown === ddId
              return (
                <div
                  key={ddId}
                  ref={(el) => {
                    if (isPill) {
                      pillDdPanelRefs.current[ddId] = el
                    } else {
                      topDdPanelRefs.current[ddId] = el
                    }
                  }}
                  className={`p-2 transition-opacity duration-200 ${
                    active
                      ? 'relative opacity-100 pointer-events-auto'
                      : 'absolute inset-x-0 top-0 opacity-0 pointer-events-none'
                  }`}
                >
                  {NAV_DROPDOWNS[ddId].items.map((sub) =>
                    sub.comingSoon ? (
                      <div
                        key={sub.label}
                        aria-disabled="true"
                        className="relative z-10 flex items-center justify-between gap-3 rounded-[10px] px-3.5 py-2.5 text-left opacity-70 select-none"
                      >
                        <div className="min-w-0">
                          <p className="text-[14px] font-semibold text-white/90">
                            {sub.label}
                          </p>
                          <p className="text-[12px] text-[#CBD5E1] mt-0.5 truncate">
                            {sub.desc}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#00A8F8]">
                          Coming Soon
                        </span>
                      </div>
                    ) : (
                      <a
                        key={sub.label}
                        href={sub.href}
                        target={sub.external ? '_blank' : undefined}
                        rel={sub.external ? 'noopener noreferrer' : undefined}
                        onMouseEnter={(e) =>
                          setDdHl({
                            top: e.currentTarget.offsetTop,
                            height: e.currentTarget.offsetHeight,
                            opacity: 1,
                          })
                        }
                        onClick={(e) => {
                          if (!sub.external) {
                            e.preventDefault()
                            scrollToSection(sub.href)
                          }
                          setOpenDropdown(null)
                        }}
                        className="relative z-10 flex items-center justify-between gap-3 rounded-[10px] px-3.5 py-2.5 text-left"
                      >
                        <div className="min-w-0">
                          <p className="text-[14px] font-semibold text-white">
                            {sub.label}
                          </p>
                          <p className="text-[12px] text-[#CBD5E1] mt-0.5 truncate">
                            {sub.desc}
                          </p>
                        </div>
                        {sub.external ? (
                          <ArrowUpRight className="w-4 h-4 text-[#00A8F8] shrink-0" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5 text-white/50 shrink-0" aria-hidden="true" />
                        )}
                      </a>
                    )
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </nav>
    )
  }

  return (
    <div className="wz-proto min-h-screen">
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-white focus:p-4" href="#beranda">Langsung ke isi halaman</a>
      {/* 01 — NAVIGATION (Natural scrolling white top bar + decoupled GPU dark pill dock on scroll) */}
      <header
        className={`sticky md:relative top-0 z-40 border-b ${
          scrolled
            ? 'max-md:bg-white/95 max-md:backdrop-blur-md max-md:border-[#DCE4F0]'
            : 'max-md:bg-white max-md:border-[#DCE4F0]/70'
        } md:bg-white md:border-[#DCE4F0]/70`}
      >
        <span
          ref={progressBarRef}
          aria-hidden="true"
          className="wz-scroll-progress md:hidden"
          style={{ transform: 'scaleX(0)' }}
        />
        <div className="mx-auto flex items-center justify-between h-16 md:h-[68px] max-w-[1280px] px-4 sm:px-6 md:px-8 lg:px-12">
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('#beranda')
            }}
            className="inline-flex items-center shrink-0 py-1"
            aria-label="Webzoka beranda"
          >
            <Image
              src="/images/prototype-agy/brand/WebzokaV2-transparent.png"
              alt="Webzoka System Solutions"
              width={2072}
              height={449}
              priority
              className="h-[26px] sm:h-[29px] md:h-[31px] w-auto object-contain"
            />
          </a>

          {renderDesktopNav('bar')}

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Link
              href={preview ? '/prototype-agy/hub/' : HUB_URL + '/login'}
              className="wz-btn-primary !min-h-[44px] !px-3.5 sm:!px-4 md:!px-5 text-[14px] md:text-[15px]"
            >
              <span>Masuk</span>
            </Link>

            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="wz-mobile-nav-panel"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[10px] border border-[#DCE4F0] text-[#002161] bg-white cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel (<768px) */}
        {mobileMenuOpen && (
          <>
            <div
              className="fixed inset-0 top-16 z-30 bg-[#06132E]/30 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <nav
              id="wz-mobile-nav-panel"
              aria-label="Navigasi seluler"
              className="wz-nav-sheet md:hidden relative z-40 border-b border-[#DCE4F0] bg-white px-4 sm:px-6 py-4 shadow-lg"
            >
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {navigation.map((item) => (
                  <li key={item.href}>
                    {item.isRoute ? (
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex min-h-[48px] items-center justify-between rounded-[10px] px-3.5 text-[15px] font-medium text-[#0B1528] bg-[#F4F7FB]/60 active:bg-[#EBF1F8]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-4 h-4 text-[#475569]" aria-hidden="true" />
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault()
                          setMobileMenuOpen(false)
                          scrollToSection(item.href)
                        }}
                        className="flex min-h-[48px] items-center justify-between rounded-[10px] px-3.5 text-[15px] font-medium text-[#0B1528] bg-[#F4F7FB]/60 active:bg-[#EBF1F8]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-4 h-4 text-[#475569]" aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-3 pt-3 border-t border-[#DCE4F0]">
                <a
                  href="#kontak"
                  onClick={(e) => {
                    e.preventDefault()
                    setMobileMenuOpen(false)
                    scrollToSection('#kontak')
                  }}
                  className="wz-btn-secondary w-full"
                >
                  Konsultasi Proyek
                </a>
              </div>
            </nav>
          </>
        )}
      </header>

      {/* Decoupled Desktop Floating Pill Dock (>=768px) */}
      <div
        data-visible={pillHeader ? 'true' : 'false'}
        aria-hidden={!pillHeader}
        className="wz-floating-pill hidden md:flex"
      >
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('#beranda')
          }}
          tabIndex={pillHeader ? undefined : -1}
          className="inline-flex items-center shrink-0 rounded-full"
          aria-label="Webzoka beranda"
        >
          <Image
            src="/images/prototype-agy/logo-icon-v2.png"
            alt="Webzoka"
            width={512}
            height={512}
            className="h-8 w-8 rounded-full bg-white p-0.5 object-contain"
          />
        </a>
        {renderDesktopNav('pill')}
        <Link
          href={preview ? '/prototype-agy/hub/' : HUB_URL + '/login'}
          tabIndex={pillHeader ? undefined : -1}
          className="wz-btn-primary !min-h-[38px] !rounded-full !px-4 text-[13.5px]"
        >
          <span>Masuk</span>
        </Link>
      </div>

      <main id="beranda" tabIndex={-1}>
        {/* 02 — HERO
          * - Mobile (<640px): Thumb-first editorial stack, auto-height
          * - Tablet/Split-Pane (640-1023px): Balanced magazine header + 2-col Dual-Track card
          * - Desktop (>=1024x680): Full-viewport fixed dark curtain receding beneath rising white sheet
          */}
        <div className="wz-hero-curtain-spacer wz-hero-light-stage">
          <div
            ref={heroWrapRef}
            data-hidden={heroHidden ? 'true' : 'false'}
            className="wz-hero-fixed-layer wz-hero-light-stage"
          >
            <section className="py-7 sm:py-12 md:py-16 lg:py-16">
              <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 md:gap-10 lg:gap-12 items-center">
                  {/* Left 7/12: Editorial Copy + Dual CTA */}
                  <div className="lg:col-span-7 min-w-0">
                    <p className="wz-hero-rise text-[11.5px] sm:text-[13px] font-semibold tracking-[0.04em] text-[#0052CC] mb-2 sm:mb-4">
                      WEBZOKA / SYSTEM SOLUTIONS
                    </p>
                    <h1 className="wz-h1 wz-hero-rise-d1 text-[#0B1528] max-w-[720px]">
                      Sistem yang dibangun untuk bisnis Anda.
                    </h1>
                    <p className="wz-lead wz-hero-rise-d2 mt-3 sm:mt-5 text-[#475569] max-w-[580px]">
                      Software siap pakai dan pengembangan sistem sesuai kebutuhan. Kami
                      membantu bisnis mengelola operasional dan membangun solusi digital
                      yang tepat.
                    </p>

                    <div className="wz-hero-rise-d3 mt-5 sm:mt-8 flex flex-row flex-wrap gap-2.5 sm:gap-3">
                      <a
                        href={HUB_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wz-btn-primary flex-1 sm:flex-none whitespace-nowrap"
                      >
                        <span>Coba Webzoka Stock</span>
                        <ArrowUpRight className="w-4 h-4 wz-arrow-shift shrink-0" aria-hidden="true" />
                      </a>
                      <a
                        href="#kontak"
                        onClick={(e) => {
                          e.preventDefault()
                          scrollToSection('#kontak')
                        }}
                        className="wz-btn-secondary flex-1 sm:flex-none whitespace-nowrap"
                      >
                        <span>Konsultasi Proyek</span>
                        <ArrowRight className="w-4 h-4 wz-arrow-shift shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Right 5/12: Interactive Dual-Track Architecture Surface (Solid Navy Focal Folio) */}
                  <div className="lg:col-span-5 min-w-0 wz-hero-rise-d3">
                    <div
                      onMouseMove={handleSpecularMove}
                      className="wz-specular-surface rounded-[14px] sm:rounded-[16px] p-4 sm:p-6 bg-[#06132E] border border-[#002161] shadow-[0_20px_50px_-16px_rgba(6,19,46,0.28)]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 sm:pb-4 border-b border-white/12">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Image
                            src="/images/prototype-agy/logo-icon-v2.png"
                            alt=""
                            width={512}
                            height={512}
                            priority
                            className="w-7 h-7 rounded-[6px] shrink-0 object-contain bg-white p-0.5"
                          />
                          <span className="text-[13px] font-semibold text-white truncate">
                            Dua Jalur Solusi Webzoka
                          </span>
                        </div>

                        <div
                          role="tablist"
                          aria-label="Pilih jalur solusi Webzoka"
                          className="inline-flex rounded-full bg-white/10 p-1 border border-white/15"
                        >
                          {(
                            [
                              { id: 'stock', label: 'Produk' },
                              { id: 'custom', label: 'Custom' },
                            ] as const
                          ).map((tab) => {
                            const selected = heroTrack === tab.id
                            return (
                              <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                onClick={() => setHeroTrack(tab.id)}
                                className={`min-h-[40px] px-3.5 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-white text-[#002161]'
                                    : 'text-[#CBD5E1] hover:text-white'
                                }`}
                              >
                                {tab.label}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      <div
                        key={heroTrack}
                        className="wz-tab-panel-anim pt-5 grid grid-cols-1 md:grid-cols-12 lg:grid-cols-1 gap-4 md:gap-6 lg:gap-0 items-start"
                      >
                        <div className="md:col-span-7 lg:col-span-1">
                          <p className="wz-tabular text-[12px] font-semibold tracking-[0.04em] text-[#00A8F8]">
                            {currentHero.eyebrow}
                          </p>
                          <h2 className="wz-h3 mt-1.5 text-white">{currentHero.title}</h2>
                          <p className="mt-2 text-[14px] sm:text-[15px] leading-relaxed text-[#CBD5E1]">
                            {currentHero.summary}
                          </p>
                        </div>

                        <div className="md:col-span-5 lg:col-span-1 lg:mt-4">
                          <ul className="space-y-2">
                            {currentHero.points.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2.5 text-[14px] text-white"
                              >
                                <Check
                                  className="w-4 h-4 mt-0.5 text-[#00A8F8] shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-4 pt-3.5 border-t border-white/12">
                            <a
                              href={currentHero.ctaHref}
                              target={currentHero.external ? '_blank' : undefined}
                              rel={currentHero.external ? 'noopener noreferrer' : undefined}
                              onClick={
                                !currentHero.external
                                  ? (e) => {
                                      e.preventDefault()
                                      scrollToSection(currentHero.ctaHref)
                                    }
                                  : undefined
                              }
                              className="wz-link-shift inline-flex items-center gap-2 min-h-[44px] text-[14px] font-semibold text-white hover:text-[#00A8F8]"
                            >
                              <span>{currentHero.ctaLabel}</span>
                              {currentHero.external ? (
                                <ArrowUpRight className="w-4 h-4 wz-arrow-shift" aria-hidden="true" />
                              ) : (
                                <ArrowRight className="w-4 h-4 wz-arrow-shift" aria-hidden="true" />
                              )}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Desktop Theater Architectural Scroll Cue */}
                <div className="hidden lg:flex items-center justify-between mt-12 pt-5 border-t border-[#DCE4F0] text-[13px] text-[#475569]">
                  <span>Webzoka Stock (SaaS Operasional) &amp; Pengembangan Sistem Custom</span>
                  <button
                    type="button"
                    onClick={() => scrollToSection('#produk')}
                    className="inline-flex items-center gap-2 font-semibold text-[#002161] hover:text-[#0052CC] cursor-pointer py-1"
                  >
                    <span>Gulir untuk membuka Webzoka Stock</span>
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* RISING CONTENT CURTAIN */}
        <div ref={curtainRef} className="wz-rising-curtain bg-white">
          {/* 03 — FEATURED PRODUCT (WEBZOKA STOCK v2 REAL DASHBOARD) */}
          <section id="produk" className="bg-white py-8 sm:py-14 md:py-20 lg:py-6">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8 lg:px-12">
              <div ref={expandTrackRef} className="wz-expand-track">
                <div className="wz-expand-sticky">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-end mb-5 md:mb-10">
                    <div className="md:col-span-7 lg:col-span-7 min-w-0">
                      <p className="wz-tabular text-[11.5px] sm:text-[13px] font-semibold tracking-[0.04em] text-[#0052CC] mb-1.5 sm:mb-2">
                        01 / PRODUK UNGGULAN
                      </p>
                      <h2 className="wz-h2 text-[#0B1528]">Kenali Webzoka Stock.</h2>
                      <p className="wz-lead mt-2 text-[#475569] max-w-[580px]">
                        Kelola persediaan dan operasional bisnis dalam satu sistem. Akses
                        informasi yang Anda butuhkan tanpa berpindah-pindah aplikasi.
                      </p>
                    </div>
                    <div className="md:col-span-5 lg:col-span-5 flex flex-row flex-wrap md:justify-end gap-2.5 sm:gap-3">
                      <a
                        href={HUB_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wz-btn-primary flex-1 sm:flex-none whitespace-nowrap"
                      >
                        <span>Mulai Sekarang</span>
                        <ArrowUpRight className="w-4 h-4 wz-arrow-shift shrink-0" aria-hidden="true" />
                      </a>
                      <a
                        href="#fitur-stock"
                        onClick={(e) => {
                          e.preventDefault()
                          scrollToSection('#fitur-stock')
                        }}
                        className="wz-btn-secondary flex-1 sm:flex-none whitespace-nowrap"
                      >
                        <span>Jelajahi Fitur</span>
                      </a>
                    </div>
                  </div>

                  {/* Full 12-Col Dark Double-Rim Software Stage with Real Dashboard */}
                  <div
                    ref={stageRef}
                    onMouseMove={handleSpecularMove}
                    className="wz-specular-surface wz-scroll-stage wz-stage-dark p-2.5 sm:p-5 md:p-6 lg:p-7"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full bg-[#00A8F8]"
                          aria-hidden="true"
                        />
                        <span className="text-[12px] sm:text-[13px] font-semibold text-white">
                          Webzoka Stock
                        </span>
                      </div>
                      <div className="inline-flex items-center gap-1 rounded-full bg-white/10 p-0.5 border border-white/15">
                        <button
                          type="button"
                          onClick={() => setStockStageMode('video')}
                          aria-pressed={stockStageMode === 'video'}
                          className={`inline-flex items-center gap-1.5 min-h-[30px] px-3 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer ${
                            stockStageMode === 'video'
                              ? 'bg-white text-[#002161]'
                              : 'text-[#CBD5E1] hover:text-white'
                          }`}
                        >
                          <Play className="w-3 h-3" aria-hidden="true" />
                          <span>Demo Alur</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setStockStageMode('hotspot')}
                          aria-pressed={stockStageMode === 'hotspot'}
                          className={`inline-flex items-center gap-1.5 min-h-[30px] px-3 rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer ${
                            stockStageMode === 'hotspot'
                              ? 'bg-white text-[#002161]'
                              : 'text-[#CBD5E1] hover:text-white'
                          }`}
                        >
                          <Pause className="w-3 h-3" aria-hidden="true" />
                          <span>Sorotan Layar</span>
                        </button>
                      </div>
                    </div>

                    <div className="relative overflow-hidden rounded-[10px] sm:rounded-[12px] border border-white/15 bg-white">
                      {stockStageMode === 'video' ? (
                        <video
                          src="/videos/webzoka-stock-demo.mp4"
                          poster="/images/prototype-agy/stock/01-dashboard.jpg"
                          width={1280}
                          height={614}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          aria-label="Demo alur kerja Webzoka Stock: buat pesanan manual, potong stok lot otomatis, dan pembaruan laporan keuangan"
                          className="block w-full h-auto"
                        />
                      ) : (
                        <>
                          <Image
                            src="/images/prototype-agy/stock/01-dashboard.jpg"
                            alt="Tampilan nyata Dashboard Webzoka Stock v2"
                            width={1902}
                            height={911}
                            priority
                            className="block w-full h-auto"
                          />

                          {/* Tablet & Desktop Hotspots Overlay */}
                          <div className="hidden md:block">
                            {STOCK_HOTSPOTS.map((spot, i) => {
                              const isActive = activeHotspot === spot.id
                              return (
                                <button
                                  key={spot.id}
                                  type="button"
                                  onClick={() => setActiveHotspot(spot.id)}
                                  aria-pressed={isActive}
                                  aria-label={`Sorotan ${i + 1}: ${spot.label}`}
                                  style={{ left: spot.x, top: spot.y }}
                                  className="wz-hotspot-dot absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0058F0] text-white text-[12px] font-bold flex items-center justify-center border-2 border-white cursor-pointer"
                                  data-active={isActive ? 'true' : 'false'}
                                >
                                  <span className="wz-tabular">{i + 1}</span>
                                </button>
                              )
                            })}
                          </div>
                        </>
                      )}
                    </div>

                    {/* Responsive Callout Bar:
                      * - Mobile: 1-col / wrap tappable chips (>=48px)
                      * - Tablet (md:): 3-col horizontal pill bar + full-width explanation
                      * - Desktop (lg:): 5/12 chips + 7/12 explanation side-by-side
                      */}
                    <div className="mt-3 sm:mt-4 md:mt-5 grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-3.5 lg:gap-4 items-center">
                      <div className="lg:col-span-5 flex overflow-x-auto gap-1.5 sm:grid sm:grid-cols-3 lg:flex lg:flex-wrap sm:gap-2">
                        {STOCK_HOTSPOTS.map((spot, i) => {
                          const isActive = activeHotspot === spot.id
                          return (
                            <button
                              key={spot.id}
                              type="button"
                              onClick={() => {
                                setActiveHotspot(spot.id)
                                setStockStageMode('hotspot')
                              }}
                              aria-pressed={isActive}
                              className={`min-h-[44px] lg:min-h-[42px] px-3 sm:px-3.5 rounded-[10px] text-[12.5px] sm:text-[13px] font-semibold transition-colors cursor-pointer border whitespace-nowrap shrink-0 sm:shrink sm:text-center ${
                                isActive
                                  ? 'bg-white text-[#002161] border-white'
                                  : 'bg-white/5 text-[#CBD5E1] border-white/15 hover:bg-white/10 hover:text-white'
                              }`}
                            >
                              <span className="wz-tabular mr-1.5 opacity-75">0{i + 1}</span>
                              {spot.label}
                            </button>
                          )
                        })}
                      </div>

                      <div
                        key={currentHotspot.id}
                        className="wz-tab-panel-anim lg:col-span-7 rounded-[10px] sm:rounded-[12px] bg-white/[0.06] border border-white/12 px-3.5 py-3 sm:px-4 sm:py-3.5"
                      >
                        <p className="text-[14px] font-semibold text-white">
                          {currentHotspot.title}
                        </p>
                        <p className="mt-1 text-[13px] sm:text-[14px] leading-relaxed text-[#CBD5E1]">
                          {currentHotspot.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 04 — STOCK FEATURES (4 DISTINCT REAL V2 MODULE SCREENSHOTS — SYMMETRIC VERTICAL CENTERING) */}
          <section
            id="fitur-stock"
            className="bg-[#F4F7FB] py-8 sm:py-14 md:py-20 lg:py-0 border-t border-[#DCE4F0]"
          >
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8 lg:px-12">
              <div ref={featuresTrackRef} className="wz-features-scroll-track">
                <div className="wz-features-sticky">
                  <div
                    data-reveal-section="features"
                    data-visible={sectionRevealed.features ? 'true' : 'false'}
                    className="wz-reveal-block flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5 lg:mb-6"
                  >
                    <div className="max-w-[640px]">
                      <p className="wz-tabular text-[12px] sm:text-[13px] font-semibold tracking-[0.04em] text-[#0052CC] mb-1.5">
                        02 / MODUL OPERASIONAL
                      </p>
                      <h2 className="wz-h2 text-[#0B1528] lg:!text-[38px] xl:!text-[42px]">
                        Kelola operasional, dari satu sistem.
                      </h2>
                      <p className="mt-1.5 text-[15px] lg:text-[16px] leading-relaxed text-[#475569]">
                        Setiap modul terhubung langsung dalam satu portal. Klik atau gulir
                        untuk melihat tampilan nyata masing-masing layar.
                      </p>
                    </div>

                    {/* Desktop Header Right: Progress Bar + Compact CTA */}
                    <div className="hidden lg:flex items-center gap-5 shrink-0 pb-0.5">
                      <div className="flex flex-col items-end gap-1.5">
                        <span className="wz-tabular text-[12px] font-semibold text-[#002161]">
                          Layar 0{activeModuleIndex + 1} / 0{STOCK_MODULES.length} ·{' '}
                          {currentModule.name}
                        </span>
                        <div className="w-36 h-[3px] rounded-full bg-[#DCE4F0] overflow-hidden">
                          <span
                            ref={featuresProgressRef}
                            className="block h-full w-full origin-left bg-[#0052CC]"
                            style={{ transform: 'scaleX(0.25)' }}
                          />
                        </div>
                      </div>
                      <a
                        href={HUB_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wz-btn-secondary !min-h-[42px] !px-4 !text-[14px]"
                      >
                        <span>Coba Stock</span>
                        <ArrowUpRight className="w-4 h-4 wz-arrow-shift" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
                    {/* Left 4/12: Symmetrically Aligned 4-Module Stack */}
                    <div className="lg:col-span-4 min-w-0">
                      <div
                        ref={moduleListRef}
                        role="tablist"
                        aria-label="Modul Webzoka Stock"
                        className="relative grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-2"
                      >
                        <span
                          aria-hidden="true"
                          className="hidden lg:block wz-sliding-pill wz-rail-card left-0 right-0 bg-white border border-[#DCE4F0] shadow-sm"
                          style={{
                            transform: `translateY(${moduleRail.top}px)`,
                            height: `${moduleRail.height}px`,
                            opacity: moduleRail.ready ? 1 : 0,
                          }}
                        />

                        {STOCK_MODULES.map((mod, idx) => {
                          const selected = activeModuleIndex === idx
                          return (
                            <button
                              key={mod.id}
                              ref={(el) => {
                                moduleBtnRefs.current[idx] = el
                              }}
                              type="button"
                              role="tab"
                              id={`tab-module-${mod.id}`}
                              aria-selected={selected}
                              aria-controls={`panel-module-${mod.id}`}
                              onClick={() => selectStockModule(idx)}
                              onKeyDown={(e) => handleModuleKeyDown(e, idx)}
                              className={`relative z-10 text-left min-h-[48px] lg:min-h-0 px-3.5 py-2.5 lg:px-4 lg:py-3 rounded-[12px] transition-colors cursor-pointer border lg:border-transparent ${
                                selected
                                  ? 'bg-[#002161] text-white border-[#002161] lg:bg-transparent lg:text-[#002161] lg:border-transparent'
                                  : 'bg-white border-[#DCE4F0] text-[#475569] hover:text-[#0B1528] lg:bg-transparent'
                              }`}
                            >
                              <div className="flex items-baseline gap-2">
                                <span
                                  className={`wz-tabular text-[12px] font-bold ${
                                    selected
                                      ? 'text-[#00A8F8] lg:text-[#0052CC]'
                                      : 'text-[#475569]'
                                  }`}
                                >
                                  {mod.index}
                                </span>
                                <span className="text-[13px] sm:text-[14px] lg:text-[15px] font-semibold leading-snug truncate">
                                  <span className="lg:hidden">{mod.shortLabel}</span>
                                  <span className="hidden lg:inline">{mod.name}</span>
                                </span>
                              </div>
                              <p className="hidden lg:line-clamp-2 mt-1 pl-6 text-[13px] leading-[1.45] text-[#475569]">
                                {mod.shortDesc}
                              </p>
                              {selected && (
                                <span
                                  aria-hidden="true"
                                  className="hidden lg:block mt-2.5 ml-6 h-[2px] rounded-full bg-[#EBF1F8] overflow-hidden"
                                >
                                  <span
                                    ref={activeTabProgressRef}
                                    className="block h-full w-full origin-left bg-[#0052CC] transition-transform duration-100"
                                    style={{ transform: 'scaleX(0.15)' }}
                                  />
                                </span>
                              )}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Right 8/12: Distinct Real v2 Screenshot Viewport (Native 1902x911 Aspect, Zero Cropping!) */}
                    <div className="lg:col-span-8 min-w-0">
                      <div
                        role="tabpanel"
                        id={`panel-module-${currentModule.id}`}
                        aria-labelledby={`tab-module-${currentModule.id}`}
                        className="wz-card-rim overflow-hidden border border-[#DCE4F0] bg-white"
                      >
                        {/* Layered 4-Screen Stage — 560ms silky crossfade + depth slide */}
                        <div className="wz-screen-stack w-full aspect-[1902/911] bg-white overflow-hidden">
                          {STOCK_MODULES.map((mod, idx) => {
                            const state =
                              idx === activeModuleIndex
                                ? 'active'
                                : idx < activeModuleIndex
                                  ? 'before'
                                  : 'after'
                            return (
                              <Image
                                key={mod.id}
                                src={mod.image}
                                alt={`Tampilan nyata layar ${mod.name} pada Webzoka Stock`}
                                width={mod.width}
                                height={mod.height}
                                data-state={state}
                                aria-hidden={idx !== activeModuleIndex}
                                className="wz-screen-layer block w-full h-full object-contain bg-white"
                              />
                            )
                          })}
                        </div>
                      </div>

                      <div className="mt-4 lg:hidden">
                        <a
                          href={HUB_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="wz-btn-secondary w-full"
                        >
                          <span>Coba Webzoka Stock</span>
                          <ArrowUpRight className="w-4 h-4 wz-arrow-shift" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 05 — PRICING (MOBILE TABBED TIER + DESKTOP 3-COL SAAS CARDS) */}
          <section
            id="harga"
            className="bg-white py-8 sm:py-14 md:py-20 lg:py-24 border-t border-[#DCE4F0]"
          >
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8 lg:px-12">
              <div
                data-reveal-section="pricing"
                data-visible={sectionRevealed.pricing ? 'true' : 'false'}
                className="wz-reveal-block text-left lg:text-center max-w-[660px] lg:mx-auto mb-5 sm:mb-8 md:mb-12"
              >
                <p className="wz-tabular text-[11.5px] sm:text-[13px] font-semibold tracking-[0.04em] text-[#0052CC] mb-1.5 sm:mb-2">
                  03 / PAKET WEBZOKA STOCK
                </p>
                <h2 className="wz-h2 text-[#0B1528]">
                  Pilih paket sesuai kebutuhan bisnis Anda.
                </h2>
                <p className="wz-lead mt-2 text-[#475569]">
                  Mulai uji coba gratis (Trial) atau pilih paket bulanan Basic dan Pro
                  untuk menjalankan operasional harian.
                </p>
              </div>

              {/* Mobile Tier Switcher (<1024px) — eliminates 2,065px 3-card stack */}
              <div
                role="tablist"
                aria-label="Pilih paket Webzoka Stock"
                className="lg:hidden grid grid-cols-3 gap-1 rounded-[12px] bg-[#F4F7FB] border border-[#DCE4F0] p-1 mb-4"
              >
                {STOCK_PLANS.map((plan) => {
                  const selected = mobilePlanId === plan.id
                  const offer = offers.find((item) => item.publicTier === plan.id)
                  const shortPrice = offer
                    ? 'Rp' + Math.round(offer.priceMonthly / 1000) + 'rb'
                    : plan.id === 'sandbox'
                      ? 'Gratis'
                      : 'Cek'
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setMobilePlanId(plan.id as 'sandbox' | 'basic' | 'pro')}
                      className={`min-h-[46px] rounded-[9px] px-2 py-1.5 text-center transition-colors cursor-pointer ${
                        selected
                          ? plan.id === 'pro'
                            ? 'bg-[#06132E] text-white shadow-sm'
                            : 'bg-white text-[#002161] shadow-sm border border-[#DCE4F0]'
                          : 'text-[#475569] hover:text-[#0B1528]'
                      }`}
                    >
                      <span className="block text-[13px] font-bold leading-tight">{plan.name}</span>
                      <span
                        className={`block text-[11px] font-medium mt-0.5 ${
                          selected
                            ? plan.id === 'pro'
                              ? 'text-[#CBD5E1]'
                              : 'text-[#0052CC]'
                            : 'text-[#64748B]'
                        }`}
                      >
                        {shortPrice}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Standard 3-Column SaaS Tier Grid on Desktop; Active Card Only on Mobile */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {STOCK_PLANS.map((plan) => {
                  const isPro = plan.id === 'pro'
                  const offer = offers.find(item => item.publicTier === plan.id)
                  const evaluation = plan.id === 'sandbox'
                  const destination = offer
                    ? HUB_URL + '/checkout/stock?plan=' + encodeURIComponent(offer.id)
                    : preview || evaluation ? HUB_URL : '/pricing/?platform=stock'
                  const mobileVisible = plan.id === mobilePlanId
                  return (
                    <article
                      key={plan.id}
                      onMouseMove={isPro ? handleSpecularMove : undefined}
                      className={`${mobileVisible ? 'flex' : 'hidden lg:flex'} flex-col justify-between p-5 sm:p-7 rounded-[16px] ${
                        isPro
                          ? 'wz-specular-surface wz-card-pro bg-[#06132E] text-white border border-[#0058F0]/40'
                          : 'wz-card-rim bg-white border border-[#DCE4F0]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3
                            className={`text-[20px] font-bold ${
                              isPro ? 'text-white' : 'text-[#0B1528]'
                            }`}
                          >
                            {plan.name}
                          </h3>
                          <span
                            className={`text-[12px] font-semibold px-2.5 py-1 rounded-[6px] ${
                              isPro
                                ? 'bg-[#0052CC] text-white'
                                : 'bg-[#F4F7FB] text-[#002161] border border-[#DCE4F0]'
                            }`}
                          >
                            {plan.badge}
                          </span>
                        </div>

                        <p
                          className={`mt-2 text-[14px] leading-relaxed ${
                            isPro ? 'text-[#CBD5E1]' : 'text-[#475569]'
                          }`}
                        >
                          {plan.tagline}
                        </p>

                        <div
                          className={`mt-5 pt-5 border-t ${
                            isPro ? 'border-white/12' : 'border-[#DCE4F0]'
                          }`}
                        >
                          <div className="flex items-baseline gap-1.5">
                            <span
                              className={`wz-tabular text-[32px] sm:text-[36px] font-bold tracking-tight leading-none ${
                                isPro ? 'text-white' : 'text-[#0B1528]'
                              }`}
                            >
                              {offer ? 'Rp' + offer.priceMonthly.toLocaleString('id-ID') : preview || evaluation ? plan.price : 'Cek harga'}
                            </span>
                            <span
                              className={`text-[13px] ${
                                isPro ? 'text-[#CBD5E1]' : 'text-[#475569]'
                              }`}
                            >
                              / {plan.period}
                            </span>
                          </div>
                        </div>

                        <ul className="mt-6 space-y-3">
                          {plan.features.map((feat) => (
                            <li
                              key={feat}
                              className={`flex items-start gap-2.5 text-[14px] leading-snug ${
                                isPro ? 'text-white' : 'text-[#0B1528]'
                              }`}
                            >
                              <Check
                                className={`w-4 h-4 mt-0.5 shrink-0 ${
                                  isPro ? 'text-[#00A8F8]' : 'text-[#0052CC]'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className={`mt-8 pt-5 border-t ${
                          isPro ? 'border-white/12' : 'border-[#DCE4F0]'
                        }`}
                      >
                        <a
                          href={destination}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            isPro
                              ? 'wz-btn-primary w-full'
                              : 'wz-btn-secondary w-full'
                          }
                        >
                          <span>{preview || evaluation || offer ? plan.ctaLabel : 'Lihat harga ' + plan.name}</span>
                          <ArrowUpRight
                            className="w-4 h-4 wz-arrow-shift"
                            aria-hidden="true"
                          />
                        </a>
                        {offer && <p className="mt-3 text-center text-xs">Pembayaran Sandbox. Tidak ada tagihan riil.</p>}
                      </div>
                    </article>
                  )
                })}
              </div>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[14px] text-[#475569]">
                <p>
                  Harga per langganan per bulan. Pengelolaan akses dan paket dilakukan
                  melalui Customer Hub.
                </p>
                <a
                  href="#kontak"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('#kontak')
                  }}
                  className="wz-link-shift inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#002161] hover:text-[#0052CC] shrink-0"
                >
                  <span>Butuh sistem khusus? Diskusikan kebutuhan Anda</span>
                  <ArrowRight className="w-4 h-4 wz-arrow-shift" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* 06 — COMPACT CLIENT PORTFOLIO CTA STRIP (Full Case Studies Live at /prototype-agy/portofolio) */}
          <section
            id="portofolio"
            className="bg-white py-8 sm:py-12 border-t border-[#DCE4F0]"
          >
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8 lg:px-12">
              <div className="rounded-[16px] sm:rounded-[18px] bg-[#F6F8FC] border border-[#DCE4F0] p-4 sm:p-7 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
                <div className="max-w-[560px] min-w-0">
                  <p className="wz-tabular text-[12px] font-semibold tracking-[0.04em] text-[#0052CC]">
                    04 / PORTOFOLIO KLIEN
                  </p>
                  <h2 className="wz-h3 mt-1.5 text-[#0B1528] text-[22px] sm:text-[26px]">
                    Dari situs publik hingga platform belajar custom.
                  </h2>
                  <p className="mt-2 text-[14px] sm:text-[15px] leading-relaxed text-[#475569]">
                    Lihat studi kasus nyata bagaimana Webzoka merancang dan membangun
                    ekosistem digital JapanArena (Website &amp; Learning Platform).
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
                  {/* Stacked Mini Previews */}
                  <div className="flex items-center -space-x-4">
                    <Image
                      src="/images/prototype-agy/japanarena-web/01-homepage.jpg"
                      alt="Pratinjau JapanArena Website"
                      width={1895}
                      height={911}
                      loading="lazy"
                      className="w-24 sm:w-28 aspect-[16/10] rounded-[8px] object-cover border-2 border-white shadow-md bg-white"
                    />
                    <Image
                      src="/images/prototype-agy/japanarena-lms/01-dashboard_siswa.jpg"
                      alt="Pratinjau JapanArena LMS"
                      width={1902}
                      height={915}
                      loading="lazy"
                      className="w-24 sm:w-28 aspect-[16/10] rounded-[8px] object-cover border-2 border-white shadow-md bg-white"
                    />
                  </div>

                  <Link
                    href={portfolioPath}
                    className="wz-btn-primary w-full sm:w-auto"
                  >
                    <span>Lihat Portofolio Klien</span>
                    <ArrowRight className="w-4 h-4 wz-arrow-shift" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 07 — OUR SERVICES (+ EMBEDDED 4-STEP CARA KERJA) */}
          <section
            id="layanan"
            className="bg-[#F4F7FB] py-8 sm:py-14 md:py-20 lg:py-24 border-t border-[#DCE4F0]"
          >
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-4 lg:sticky lg:top-24 min-w-0">
                  <p className="wz-tabular text-[12px] sm:text-[13px] font-semibold tracking-[0.04em] text-[#0052CC] mb-2">
                    05 / LAYANAN PENGEMBANGAN
                  </p>
                  <h2 className="wz-h2 text-[#0B1528]">
                    Solusi sesuai cara bisnis Anda bekerja.
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569]">
                    Setiap bisnis memiliki alur operasional sendiri. Kami merancang dan
                    membangun website serta sistem yang mengikuti kebutuhan tersebut.
                  </p>
                  <div className="mt-6 hidden lg:flex flex-wrap gap-3">
                    <a
                      href="#kontak"
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection('#kontak')
                      }}
                      className="wz-btn-primary"
                    >
                      <span>Diskusikan Proyek</span>
                      <ArrowRight className="w-4 h-4 wz-arrow-shift" aria-hidden="true" />
                    </a>
                    <Link href={portfolioPath} className="wz-btn-secondary">
                      <span>Lihat Portofolio</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-8 min-w-0 divide-y divide-[#DCE4F0] border-t border-b border-[#DCE4F0]">
                  {SERVICES.map((svc) => {
                    const isOpen = openServiceId === svc.id
                    return (
                      <div key={svc.id}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`svc-panel-${svc.id}`}
                          onClick={() =>
                            setOpenServiceId((prev) => (prev === svc.id ? '' : svc.id))
                          }
                          className="w-full min-h-[64px] py-4 sm:py-5 flex items-start justify-between gap-4 text-left cursor-pointer group"
                        >
                          <div className="flex items-baseline gap-3.5 sm:gap-4 min-w-0">
                            <span className="wz-tabular text-[13px] font-bold text-[#0052CC] shrink-0">
                              {svc.index}
                            </span>
                            <div className="min-w-0">
                              <h3 className="text-[17px] sm:text-[19px] md:text-[20px] font-semibold text-[#0B1528] group-hover:text-[#002161]">
                                {svc.title}
                              </h3>
                              <p className="mt-1 text-[14px] text-[#475569]">{svc.brief}</p>
                            </div>
                          </div>
                          <ChevronDown
                            className={`w-5 h-5 mt-1 text-[#475569] shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#002161]' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <div
                          id={`svc-panel-${svc.id}`}
                          className="wz-accordion-body"
                          data-open={isOpen ? 'true' : 'false'}
                        >
                          <div className="wz-accordion-inner">
                            <div className="pb-5 pl-7 sm:pl-9 pr-2">
                              <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#475569]">
                                {svc.detail}
                              </p>
                              <a
                                href={waLink(svc.waMessage)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="wz-link-shift mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-[#0052CC] hover:text-[#002161]"
                              >
                                <span>Konsultasi via WhatsApp</span>
                                <ArrowUpRight className="w-4 h-4 wz-arrow-shift" aria-hidden="true" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Embedded 4-Step Process Rail (2x2 mobile/tablet -> 4-col desktop) */}
              <div
                data-reveal-section="steps"
                className="mt-8 sm:mt-12 md:mt-16 pt-7 sm:pt-10 md:pt-12 border-t border-[#DCE4F0]"
              >
                <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.04em] text-[#002161] mb-4 sm:mb-6">
                  CARA KAMI BEKERJA
                </p>
                <div className="hidden lg:block relative h-[2px] w-full bg-[#DCE4F0] mb-5 overflow-hidden">
                  <div
                    data-visible={sectionRevealed.steps ? 'true' : 'false'}
                    className="wz-step-rail-line absolute inset-0 bg-[#0052CC]"
                  />
                </div>
                <ol className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {WORK_STEPS.map((item) => (
                    <li
                      key={item.step}
                      className="relative pl-3 sm:pl-4 lg:pl-0 border-l-2 lg:border-l-0 border-[#DCE4F0]"
                    >
                      <span className="wz-tabular text-[12px] sm:text-[13px] font-bold text-[#0052CC]">
                        {item.step}
                      </span>
                      <h3 className="mt-0.5 sm:mt-1 text-[15px] sm:text-[17px] font-semibold text-[#0B1528]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13px] sm:text-[14px] leading-snug sm:leading-relaxed text-[#475569]">
                        {item.desc}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 lg:hidden">
                  <a
                    href="#kontak"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection('#kontak')
                    }}
                    className="wz-btn-primary w-full sm:w-auto"
                  >
                    <span>Diskusikan Proyek</span>
                    <ArrowRight className="w-4 h-4 wz-arrow-shift" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 08 — ABOUT WEBZOKA (WORD-BY-WORD SCROLL HIGHLIGHT ON DESKTOP) */}
          <section
            ref={aboutSectionRef}
            id="tentang"
            className="bg-white py-8 sm:py-14 md:py-24 border-t border-[#DCE4F0]"
          >
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-12 items-start">
                <div className="lg:col-span-5 min-w-0">
                  <p className="wz-tabular text-[11.5px] sm:text-[13px] font-semibold tracking-[0.04em] text-[#0052CC] mb-1.5 sm:mb-2">
                    06 / TENTANG WEBZOKA
                  </p>
                  <h2 className="wz-h2 text-[#0B1528]">
                    Teknologi yang dibangun dengan tujuan.
                  </h2>
                </div>

                <div className="lg:col-span-7 min-w-0">
                  <p className="text-[15px] sm:text-[18px] md:text-[22px] leading-[1.58] font-normal sm:font-medium tracking-[-0.01em] text-[#0B1528]">
                    {ABOUT_WORDS.map((word, idx) => (
                      <span
                        key={`${word}-${idx}`}
                        ref={(el) => {
                          aboutWordRefs.current[idx] = el
                        }}
                        className="wz-word-lit"
                      >
                        {word}
                        {idx < ABOUT_WORDS.length - 1 ? ' ' : ''}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              <div className="mt-7 sm:mt-10 md:mt-14 pt-6 sm:pt-8 border-t border-[#DCE4F0] grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                {PRINCIPLES.map((p, idx) => (
                  <div key={p.title}>
                    <p className="wz-tabular text-[12px] font-bold text-[#0052CC]">
                      0{idx + 1}
                    </p>
                    <h3 className="mt-1 text-[18px] font-semibold text-[#0B1528]">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 09 — CONTACT & CTA */}
          <section id="kontak" className="bg-white lg:px-6 lg:pb-6">
            <div
              ref={ctaCurtainRef}
              className="wz-cta-curtain bg-[#06132E] py-9 sm:py-16 md:py-24 text-white"
            >
              <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8 lg:px-12">
                <div className="max-w-[720px]">
                  <p className="wz-tabular text-[11.5px] sm:text-[13px] font-semibold tracking-[0.04em] text-[#00A8F8] mb-2">
                    07 / MULAI SEKARANG
                  </p>
                  <h2 className="wz-h2 text-white">
                    Apa yang ingin Anda bangun selanjutnya?
                  </h2>
                  <p className="wz-lead mt-2.5 text-[#CBD5E1]">
                    Pilih jalur yang sesuai: langsung coba Webzoka Stock lewat Customer
                    Hub atau jadwalkan diskusi untuk kebutuhan website dan sistem custom
                    bisnis Anda.
                  </p>
                </div>

                <div className="mt-6 sm:mt-9 md:mt-10 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5 md:gap-6 pt-6 sm:pt-8 border-t border-white/15">
                  <div
                    onMouseMove={handleSpecularMove}
                    className="wz-specular-surface rounded-[14px] bg-white/[0.05] border border-white/15 p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5"
                  >
                    <div>
                      <h3 className="wz-h3 text-white">Mulai dengan Webzoka Stock</h3>
                      <p className="mt-1.5 sm:mt-2 text-[13.5px] sm:text-[15px] leading-relaxed text-[#CBD5E1]">
                        Masuk ke Customer Hub untuk mencoba Trial atau memilih paket
                        Basic dan Pro bagi tim operasional Anda.
                      </p>
                    </div>
                    <a
                      href={HUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wz-btn-primary w-full sm:w-auto self-start"
                    >
                      <span>Mulai dengan Stock</span>
                      <ArrowUpRight className="w-4 h-4 wz-arrow-shift" aria-hidden="true" />
                    </a>
                  </div>

                  <div
                    onMouseMove={handleSpecularMove}
                    className="wz-specular-surface rounded-[14px] bg-white/[0.05] border border-white/15 p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5"
                  >
                    <div>
                      <h3 className="wz-h3 text-white">Punya kebutuhan proyek custom?</h3>
                      <p className="mt-1.5 sm:mt-2 text-[13.5px] sm:text-[15px] leading-relaxed text-[#CBD5E1]">
                        Sampaikan gambaran website, portal operasional, atau integrasi
                        yang dibutuhkan untuk mendapatkan pemetaan awal bersama tim
                        Webzoka.
                      </p>
                    </div>
                    <a
                      href={waConsultUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wz-btn-on-dark w-full sm:w-auto self-start"
                    >
                      <span>Hubungi via WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4 wz-arrow-shift" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* 10 — FOOTER */}
      <footer className="bg-white border-t border-[#DCE4F0] pt-8 pb-7 sm:pt-12 sm:pb-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 pb-6 sm:pb-10 border-b border-[#DCE4F0]">
            <div className="lg:col-span-5 min-w-0">
              <Image
                src="/images/prototype-agy/brand/WebzokaV2-transparent.png"
                alt="Webzoka System Solutions"
                width={2072}
                height={449}
                loading="lazy"
                className="h-[26px] sm:h-[28px] w-auto object-contain"
              />
              <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-[14px] leading-relaxed text-[#475569] max-w-[380px]">
                Webzoka System Solutions: software operasional siap pakai dan
                pengembangan sistem custom untuk bisnis Indonesia.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-8">
              <div>
                <h2 className="text-[13px] font-semibold tracking-[0.04em] text-[#002161] mb-3">
                  PRODUK
                </h2>
                <ul className="space-y-1.5 text-[14px]">
                  <li>
                    <a
                      href="#produk"
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection('#produk')
                      }}
                      className="inline-flex min-h-[40px] items-center text-[#475569] hover:text-[#002161]"
                    >
                      Webzoka Stock
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-[13px] font-semibold tracking-[0.04em] text-[#002161] mb-3">
                  PERUSAHAAN
                </h2>
                <ul className="space-y-1.5 text-[14px]">
                  <li>
                    <a
                      href="#layanan"
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection('#layanan')
                      }}
                      className="inline-flex min-h-[40px] items-center text-[#475569] hover:text-[#002161]"
                    >
                      Layanan
                    </a>
                  </li>
                  <li>
                    <Link
                      href={portfolioPath}
                      className="inline-flex min-h-[40px] items-center text-[#475569] hover:text-[#002161]"
                    >
                      Portofolio
                    </Link>
                  </li>
                  <li>
                    <a
                      href="#tentang"
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection('#tentang')
                      }}
                      className="inline-flex min-h-[40px] items-center text-[#475569] hover:text-[#002161]"
                    >
                      Tentang Webzoka
                    </a>
                  </li>
                  <li>
                    <a
                      href="#kontak"
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection('#kontak')
                      }}
                      className="inline-flex min-h-[40px] items-center text-[#475569] hover:text-[#002161]"
                    >
                      Kontak
                    </a>
                  </li>
                  <li>
                    <a
                      href={HUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1 text-[#475569] hover:text-[#002161]"
                    >
                      <span>Customer Hub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h2 className="text-[13px] font-semibold tracking-[0.04em] text-[#002161] mb-3">
                  LEGAL
                </h2>
                <ul className="flex flex-wrap gap-x-5 gap-y-1 sm:block sm:space-y-1.5 text-[14px]">
                  <li>
                    <Link
                      href="/kebijakan-privasi"
                      className="inline-flex min-h-[40px] items-center text-[#475569] hover:text-[#002161]"
                    >
                      Kebijakan Privasi
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/syarat-ketentuan"
                      className="inline-flex min-h-[40px] items-center text-[#475569] hover:text-[#002161]"
                    >
                      Syarat &amp; Ketentuan
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] text-[#475569]">
            <p>© 2026 Webzoka. Seluruh hak cipta dilindungi.</p>
            <div className="flex flex-wrap items-center gap-4">
              {!preview && (
                <button
                  type="button"
                  onClick={(event) =>
                    document.dispatchEvent(
                      new CustomEvent('webzoka:privacy-preferences', {
                        detail: { opener: event.currentTarget },
                      })
                    )
                  }
                  className="inline-flex min-h-[40px] items-center text-[#475569] hover:text-[#002161] underline-offset-4 hover:underline cursor-pointer"
                >
                  Pilihan Privasi
                </button>
              )}
              {preview && <p>Prototype Interaktif v1.0 (Terisolasi untuk Owner Review)</p>}
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}
