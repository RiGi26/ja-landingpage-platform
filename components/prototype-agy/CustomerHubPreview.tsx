'use client'

import Image from 'next/image'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronsUpDown,
  Clock,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  HelpCircle,
  LayoutGrid,
  LogOut,
  Menu,
  Plus,
  RefreshCw,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react'

type HubScreen = 'login' | 'systems' | 'billing' | 'team' | 'support'
type AccountScenario = 'active' | 'activating' | 'unpaid_sandbox' | 'empty'

const SYNTHETIC_WORKSPACES = [
  {
    id: 'owned-1',
    initials: 'MJ',
    name: 'Usaha Maju Jaya',
    role: 'Pemilik Usaha',
    accessType: 'Usaha milik sendiri',
    isOwner: true,
  },
  {
    id: 'invited-1',
    initials: 'BB',
    name: 'Toko Berkah Bersama',
    role: 'Operator Undangan',
    accessType: 'Keanggotaan undangan',
    isOwner: false,
  },
] as const

const SYNTHETIC_INVOICES = [
  {
    id: 'INV-2026-1201',
    date: '16 Des 2026',
    plan: 'Webzoka Stock Basic (Sandbox)',
    amount: 'Rp149.000',
    status: 'Simulasi',
  },
  {
    id: 'INV-2026-1101',
    date: '16 Nov 2026',
    plan: 'Webzoka Stock Basic',
    amount: 'Rp149.000',
    status: 'Lunas',
  },
] as const

export default function CustomerHubPreview() {
  const [screen, setScreen] = useState<HubScreen>('login')
  const [scenario, setScenario] = useState<AccountScenario>('active')
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login')
  const [showPassword, setShowPassword] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false)
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string>('owned-1')
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null)

  const activeWorkspace =
    SYNTHETIC_WORKSPACES.find((w) => w.id === activeWorkspaceId) ??
    SYNTHETIC_WORKSPACES[0]

  const handleActionFeedback = (msg: string) => {
    setStatusFeedback(msg)
    window.setTimeout(() => setStatusFeedback(null), 3200)
  }

  return (
    <div className="wz-proto min-h-screen bg-[#F4F7FB] flex flex-col">
      {/* ====================================================================
          SCREEN 1: LOGIN / SIGNUP (Full-Viewport Architectural Split Screen)
         ==================================================================== */}
      {screen === 'login' ? (
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 bg-white">
          {/* Left 5/12: Full-Height Deep Cobalt Brand Stage */}
          <div className="lg:col-span-5 wz-hero-dark-stage p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-10">
            <div>
              <div className="flex items-center justify-between gap-3">
                <Link
                  href="/prototype-agy"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-white px-3 py-1.5 shadow-sm"
                  aria-label="Kembali ke beranda Webzoka"
                >
                  <Image
                    src="/images/prototype-agy/brand/WebzokaV2-transparent.png"
                    alt="Webzoka"
                    width={2072}
                    height={449}
                    className="h-5 w-auto object-contain"
                  />
                </Link>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-[#00A8F8]">
                  CUSTOMER HUB
                </span>
              </div>

              <h1 className="mt-8 sm:mt-10 text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.03em] text-white max-w-[440px]">
                Satu pintu untuk aplikasi dan langganan Anda.
              </h1>
              <p className="mt-3.5 text-[15px] leading-relaxed text-[#CBD5E1] max-w-[420px]">
                Masuk dengan akun Webzoka untuk membuka Webzoka Stock, mengelola
                paket langganan, dan memeriksa status tagihan usaha Anda.
              </p>

              {/* Double-Rim Preview Tile (shows what's inside without fake stats) */}
              <div className="mt-8 hidden sm:block rounded-[16px] bg-white/[0.06] border border-white/15 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10 text-[12px]">
                  <span className="font-semibold text-white">Di dalam Customer Hub</span>
                  <span className="text-[#00A8F8] font-medium">hub.webzoka.com</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  <div className="rounded-[10px] bg-white/[0.06] border border-white/10 p-3">
                    <LayoutGrid className="w-4 h-4 text-[#00A8F8]" aria-hidden="true" />
                    <p className="mt-2 text-[12px] font-semibold text-white">Aplikasi Saya</p>
                    <p className="mt-0.5 text-[11px] text-[#CBD5E1]">Buka Stock &amp; usaha</p>
                  </div>
                  <div className="rounded-[10px] bg-white/[0.06] border border-white/10 p-3">
                    <CreditCard className="w-4 h-4 text-[#00A8F8]" aria-hidden="true" />
                    <p className="mt-2 text-[12px] font-semibold text-white">Tagihan</p>
                    <p className="mt-0.5 text-[11px] text-[#CBD5E1]">Status paket aktif</p>
                  </div>
                  <div className="rounded-[10px] bg-white/[0.06] border border-white/10 p-3">
                    <Users className="w-4 h-4 text-[#00A8F8]" aria-hidden="true" />
                    <p className="mt-2 text-[12px] font-semibold text-white">Tim Usaha</p>
                    <p className="mt-0.5 text-[11px] text-[#CBD5E1]">Atur hak operator</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row lg:flex-col gap-2.5 text-[13px] text-[#CBD5E1]">
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#00A8F8] shrink-0" aria-hidden="true" />
                <span>Isolasi akses antar usaha terjaga</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00A8F8] shrink-0" aria-hidden="true" />
                <span>Otomatis kembali ke tujuan aplikasi setelah masuk</span>
              </p>
            </div>
          </div>

          {/* Right 7/12: Spacious Clean Form Canvas */}
          <div className="lg:col-span-7 flex flex-col justify-center px-5 py-8 sm:px-10 md:px-14 lg:px-16">
            <div className="mx-auto w-full max-w-[420px]">
              {/* Mode Switcher */}
              <div
                role="tablist"
                aria-label="Pilih mode autentikasi"
                className="grid grid-cols-2 rounded-[12px] bg-[#F4F7FB] p-1 border border-[#DCE4F0] mb-7"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={authTab === 'login'}
                  onClick={() => setAuthTab('login')}
                  className={`min-h-[42px] rounded-[9px] text-[14px] font-semibold transition-all cursor-pointer ${
                    authTab === 'login'
                      ? 'bg-white text-[#002161] shadow-sm'
                      : 'text-[#475569] hover:text-[#0B1528]'
                  }`}
                >
                  Masuk
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={authTab === 'signup'}
                  onClick={() => setAuthTab('signup')}
                  className={`min-h-[42px] rounded-[9px] text-[14px] font-semibold transition-all cursor-pointer ${
                    authTab === 'signup'
                      ? 'bg-white text-[#002161] shadow-sm'
                      : 'text-[#475569] hover:text-[#0B1528]'
                  }`}
                >
                  Daftar Akun
                </button>
              </div>

              <h2 className="text-[24px] sm:text-[26px] font-bold tracking-tight text-[#0B1528]">
                {authTab === 'login'
                  ? 'Masuk ke Customer Hub'
                  : 'Buat akun Webzoka baru'}
              </h2>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#475569]">
                {authTab === 'login'
                  ? 'Buka aplikasi, kelola langganan, dan lihat tagihan Anda.'
                  : 'Daftar dengan Google atau gunakan email Anda.'}
              </p>

              {/* Google Button with Authentic Multi-Color Google SVG */}
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setScreen('systems')}
                  className="w-full min-h-[48px] rounded-[10px] border border-[#CBD5E1] bg-white hover:bg-[#F4F7FB] hover:border-[#94A3B8] px-4 text-[14px] font-semibold text-[#0B1528] flex items-center justify-center gap-3 shadow-xs transition-colors cursor-pointer"
                >
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.08.72-2.46 1.15-4.22 1.15-3.24 0-5.99-2.19-6.97-5.13H1.03v3.14C3.05 21.16 7.21 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.03 14.01c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.15H1.03A11.96 11.96 0 0 0 0 11.65c0 1.93.46 3.76 1.03 5.5l4-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.05 2.84 1.03 6.85l4 3.14c.98-2.94 3.73-5.24 6.97-5.24Z"
                    />
                  </svg>
                  <span>
                    {authTab === 'login'
                      ? 'Lanjutkan dengan Google'
                      : 'Daftar dengan Google'}
                  </span>
                </button>
                <p className="mt-2 text-[12px] leading-relaxed text-[#475569]">
                  {authTab === 'login'
                    ? 'Jika Anda belum punya akun Webzoka, kami akan membuatnya saat Anda melanjutkan dengan Google.'
                    : 'Akun Google langsung aktif tanpa perlu menunggu email verifikasi.'}
                </p>
              </div>

              <div className="my-6 flex items-center gap-3 text-[12px] font-medium text-[#475569]">
                <span className="h-px flex-1 bg-[#DCE4F0]" />
                <span>atau masuk dengan email</span>
                <span className="h-px flex-1 bg-[#DCE4F0]" />
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setScreen('systems')
                }}
                className="space-y-4"
              >
                <div>
                  <label
                    htmlFor="hub-email"
                    className="block text-[13px] font-semibold text-[#0B1528] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="hub-email"
                    type="email"
                    autoComplete="email"
                    placeholder="nama@usahaanda.com"
                    className="w-full min-h-[48px] rounded-[10px] border border-[#CBD5E1] bg-white px-3.5 text-[16px] text-[#0B1528] placeholder:text-[#94A3B8] focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/15 focus:outline-none transition-shadow"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="hub-password"
                      className="text-[13px] font-semibold text-[#0B1528]"
                    >
                      Kata sandi
                    </label>
                    {authTab === 'login' && (
                      <button
                        type="button"
                        onClick={() =>
                          handleActionFeedback('Preview: tautan pemulihan dikirim ke email.')
                        }
                        className="text-[12px] font-semibold text-[#0052CC] hover:text-[#002161] cursor-pointer py-0.5"
                      >
                        Lupa kata sandi?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      id="hub-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete={
                        authTab === 'login' ? 'current-password' : 'new-password'
                      }
                      placeholder="Minimal 8 karakter"
                      className="w-full min-h-[48px] rounded-[10px] border border-[#CBD5E1] bg-white pl-3.5 pr-12 text-[16px] text-[#0B1528] placeholder:text-[#94A3B8] focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/15 focus:outline-none transition-shadow"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={
                        showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'
                      }
                      className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-[8px] text-[#475569] hover:text-[#0B1528] hover:bg-[#F4F7FB] cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {authTab === 'signup' && (
                  <p className="text-[12px] leading-relaxed text-[#475569] bg-[#F4F7FB] border border-[#DCE4F0] rounded-[10px] px-3.5 py-2.5">
                    Untuk pendaftaran email, buka tautan verifikasi yang kami kirim ke
                    email Anda di browser yang sama.
                  </p>
                )}

                <button type="submit" className="wz-btn-primary w-full mt-2">
                  <span>
                    {authTab === 'login' ? 'Masuk ke Customer Hub' : 'Buat Akun'}
                  </span>
                </button>
              </form>

              <div className="mt-8 pt-5 border-t border-[#DCE4F0] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#475569]">
                <Link href="/prototype-agy" className="font-semibold text-[#002161] hover:text-[#0052CC]">
                  ← Kembali ke Webzoka.com
                </Link>
                <div className="flex items-center gap-3">
                  <Link href="/kebijakan-privasi" className="hover:text-[#002161]">
                    Privasi
                  </Link>
                  <Link href="/syarat-ketentuan" className="hover:text-[#002161]">
                    Ketentuan
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </main>
      ) : (
        /* ==================================================================
           AUTHENTICATED WORKSPACE WITH LEFT SIDEBAR (SCREENS 2, 3, 4, 5)
           ================================================================== */
        <div className="flex-1 flex flex-col lg:flex-row min-h-0">
          {/* Desktop Left Sidebar (>=1024px) */}
          <aside
            aria-label="Menu Customer Hub"
            className="hidden lg:flex lg:w-[272px] shrink-0 flex-col justify-between bg-white border-r border-[#DCE4F0] p-5"
          >
            <div className="space-y-6">
              {/* Brand + Hub Badge */}
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#DCE4F0]">
                <Image
                  src="/images/prototype-agy/brand/WebzokaV2-transparent.png"
                  alt="Webzoka"
                  width={2072}
                  height={449}
                  className="h-6 w-auto object-contain"
                />
                <span className="rounded-[6px] bg-[#F4F7FB] border border-[#DCE4F0] px-2 py-0.5 text-[11px] font-semibold text-[#002161]">
                  Hub
                </span>
              </div>

              {/* Vercel / Clerk-Style Quiet-Chrome Workspace Switcher */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setWorkspaceMenuOpen((v) => !v)}
                  aria-expanded={workspaceMenuOpen}
                  aria-label="Pilih usaha aktif"
                  className="w-full text-left rounded-[11px] bg-[#F4F7FB] hover:bg-[#EBF1F8] px-3 py-2.5 border border-[#DCE4F0] transition-colors cursor-pointer flex items-center justify-between gap-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-[8px] bg-[#002161] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                      {scenario === 'empty' ? (
                        <Building2 className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        activeWorkspace.initials
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-[#0B1528] truncate">
                        {scenario === 'empty' ? 'Belum ada usaha' : activeWorkspace.name}
                      </p>
                      <p className="flex items-center gap-1.5 text-[11px] text-[#475569] truncate">
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            scenario === 'empty'
                              ? 'bg-[#94A3B8]'
                              : activeWorkspace.isOwner
                                ? 'bg-[#0052CC]'
                                : 'bg-emerald-500'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate">
                          {scenario === 'empty' ? 'Buat usaha pertama' : activeWorkspace.role}
                        </span>
                      </p>
                    </div>
                  </div>
                  <ChevronsUpDown
                    className="w-4 h-4 text-[#475569] shrink-0"
                    aria-hidden="true"
                  />
                </button>

                {workspaceMenuOpen && (
                  <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 rounded-[12px] bg-white border border-[#DCE4F0] shadow-[0_12px_32px_-8px_rgba(6,19,46,0.18)] p-1.5 space-y-1">
                    <p className="px-2.5 pt-1 pb-0.5 text-[10px] font-semibold tracking-[0.05em] text-[#475569]">
                      USAHA MILIK SENDIRI
                    </p>
                    {SYNTHETIC_WORKSPACES.filter((w) => w.isOwner).map((ws) => {
                      const selected = ws.id === activeWorkspace.id
                      return (
                        <button
                          key={ws.id}
                          type="button"
                          onClick={() => {
                            setActiveWorkspaceId(ws.id)
                            setWorkspaceMenuOpen(false)
                          }}
                          className={`w-full text-left rounded-[8px] px-2.5 py-2 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#EBF1F8] text-[#002161]'
                              : 'hover:bg-[#F4F7FB] text-[#0B1528]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-6 h-6 rounded-[6px] bg-[#002161] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                              {ws.initials}
                            </span>
                            <div className="min-w-0">
                              <p className="text-[13px] font-semibold truncate">{ws.name}</p>
                              <p className="text-[11px] text-[#475569] truncate">{ws.role}</p>
                            </div>
                          </div>
                          {selected && (
                            <Check className="w-4 h-4 text-[#0052CC] shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      )
                    })}

                    <div className="my-1 h-px bg-[#DCE4F0]" />
                    <p className="px-2.5 pt-0.5 pb-0.5 text-[10px] font-semibold tracking-[0.05em] text-[#475569]">
                      UNDANGAN TIM
                    </p>
                    {SYNTHETIC_WORKSPACES.filter((w) => !w.isOwner).map((ws) => {
                      const selected = ws.id === activeWorkspace.id
                      return (
                        <button
                          key={ws.id}
                          type="button"
                          onClick={() => {
                            setActiveWorkspaceId(ws.id)
                            setWorkspaceMenuOpen(false)
                          }}
                          className={`w-full text-left rounded-[8px] px-2.5 py-2 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#EBF1F8] text-[#002161]'
                              : 'hover:bg-[#F4F7FB] text-[#0B1528]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-6 h-6 rounded-[6px] bg-[#475569] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                              {ws.initials}
                            </span>
                            <div className="min-w-0">
                              <p className="text-[13px] font-semibold truncate">{ws.name}</p>
                              <p className="text-[11px] text-[#475569] truncate">{ws.role}</p>
                            </div>
                          </div>
                          {selected && (
                            <Check className="w-4 h-4 text-[#0052CC] shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Left Sidebar Menu */}
              <nav aria-label="Navigasi Customer Hub" className="space-y-1">
                <p className="px-3 pb-1 text-[11px] font-semibold tracking-[0.04em] text-[#475569]">
                  MENU UTAMA
                </p>
                {(
                  [
                    { id: 'systems', label: 'Aplikasi Saya', icon: LayoutGrid },
                    { id: 'billing', label: 'Tagihan & Langganan', icon: CreditCard },
                    { id: 'team', label: 'Anggota Tim', icon: Users },
                    { id: 'support', label: 'Bantuan', icon: HelpCircle },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon
                  const active = screen === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setScreen(item.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`w-full min-h-[44px] flex items-center gap-3 rounded-[10px] px-3.5 text-[14px] font-semibold transition-colors cursor-pointer text-left ${
                        active
                          ? 'bg-[#002161] text-white shadow-xs'
                          : 'text-[#475569] hover:bg-[#F4F7FB] hover:text-[#0B1528]'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-[#00A8F8]' : 'text-[#475569]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </nav>
            </div>

            {/* Bottom Account & Logout */}
            <div className="pt-5 border-t border-[#DCE4F0] space-y-3">
              <div className="flex items-center gap-3 px-1">
                <div className="w-9 h-9 rounded-full bg-[#002161] text-white text-[13px] font-bold flex items-center justify-center shrink-0">
                  BS
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[#0B1528] truncate">
                    Budi Santoso
                  </p>
                  <p className="text-[11px] text-[#475569] truncate">
                    budi@usahamaju.com
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setScreen('login')}
                className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#DCE4F0] bg-white px-3 text-[13px] font-semibold text-[#475569] hover:text-[#0B1528] hover:bg-[#F4F7FB] cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>Keluar</span>
              </button>
            </div>
          </aside>

          {/* Mobile & Tablet Top Bar (<1024px) + Slide-Over Left Drawer */}
          <div className="lg:hidden bg-white border-b border-[#DCE4F0] px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Buka menu Customer Hub"
                className="inline-flex w-11 h-11 items-center justify-center rounded-[10px] border border-[#DCE4F0] text-[#002161] bg-white cursor-pointer shrink-0"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
              <Image
                src="/images/prototype-agy/brand/WebzokaV2-transparent.png"
                alt="Webzoka"
                width={2072}
                height={449}
                className="h-6 w-auto object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => setScreen('login')}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border border-[#DCE4F0] bg-white px-3 text-[13px] font-semibold text-[#475569]"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Keluar</span>
            </button>
          </div>

          {mobileSidebarOpen && (
            <div className="lg:hidden fixed inset-0 z-50 flex">
              <div
                className="fixed inset-0 bg-[#06132E]/50"
                onClick={() => setMobileSidebarOpen(false)}
                aria-hidden="true"
              />
              <aside className="relative z-10 w-[280px] max-w-[85vw] bg-white h-full p-5 flex flex-col justify-between shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#DCE4F0]">
                    <Image
                      src="/images/prototype-agy/brand/WebzokaV2-transparent.png"
                      alt="Webzoka"
                      width={2072}
                      height={449}
                      className="h-6 w-auto object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => setMobileSidebarOpen(false)}
                      aria-label="Tutup menu"
                      className="w-10 h-10 rounded-[10px] border border-[#DCE4F0] inline-flex items-center justify-center text-[#0B1528]"
                    >
                      <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>

                  <nav aria-label="Menu Customer Hub seluler" className="space-y-1.5">
                    {(
                      [
                        { id: 'systems', label: 'Aplikasi Saya', icon: LayoutGrid },
                        { id: 'billing', label: 'Tagihan & Langganan', icon: CreditCard },
                        { id: 'team', label: 'Anggota Tim', icon: Users },
                        { id: 'support', label: 'Bantuan', icon: HelpCircle },
                      ] as const
                    ).map((item) => {
                      const Icon = item.icon
                      const active = screen === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setScreen(item.id)
                            setMobileSidebarOpen(false)
                          }}
                          className={`w-full min-h-[48px] flex items-center gap-3 rounded-[10px] px-3.5 text-[15px] font-semibold text-left ${
                            active
                              ? 'bg-[#002161] text-white'
                              : 'text-[#475569] hover:bg-[#F4F7FB]'
                          }`}
                        >
                          <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{item.label}</span>
                        </button>
                      )
                    })}
                  </nav>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMobileSidebarOpen(false)
                    setScreen('login')
                  }}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#DCE4F0] text-[14px] font-semibold text-[#475569]"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Keluar</span>
                </button>
              </aside>
            </div>
          )}

          {/* Main Hub Workspace Content */}
          <main className="flex-1 min-w-0 px-4 sm:px-6 md:px-8 lg:px-10 py-6 sm:py-8 md:py-10">
            <div className="mx-auto max-w-[960px] space-y-6">
              {statusFeedback && (
                <div
                  role="status"
                  className="rounded-[12px] bg-[#06132E] text-white px-4 py-3 text-[13px] font-medium flex items-center justify-between gap-3"
                >
                  <span>{statusFeedback}</span>
                  <button
                    type="button"
                    onClick={() => setStatusFeedback(null)}
                    className="text-[#00A8F8] font-semibold cursor-pointer"
                  >
                    Tutup
                  </button>
                </div>
              )}

            {/* --------------------------------------------------------------
                SCREEN 2: APLIKASI SAYA (1 State = 1 Primary Action)
               -------------------------------------------------------------- */}
            {screen === 'systems' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-[24px] sm:text-[28px] font-bold text-[#0B1528] tracking-tight">
                    Aplikasi Saya
                  </h1>
                  <p className="mt-1 text-[14px] text-[#475569]">
                    Buka aplikasi Webzoka yang terhubung dengan usaha Anda atau akses
                    undangan tim.
                  </p>
                </div>

                {/* Adaptive Primary Card per Audit Section 3C */}
                {scenario === 'empty' ? (
                  <div className="rounded-[16px] bg-white border border-[#DCE4F0] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div className="max-w-[540px]">
                      <div className="inline-flex items-center gap-2 rounded-full bg-[#F4F7FB] border border-[#DCE4F0] px-3 py-1 text-[12px] font-semibold text-[#002161]">
                        <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Belum ada usaha aktif</span>
                      </div>
                      <h2 className="mt-3 text-[20px] font-bold text-[#0B1528]">
                        Mulai dengan menambahkan usaha Anda
                      </h2>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[#475569]">
                        Buat profil usaha terlebih dahulu sebelum memilih paket Sandbox,
                        Basic, atau Pro untuk Webzoka Stock.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setScenario('active')}
                      className="wz-btn-primary w-full sm:w-auto shrink-0"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Tambahkan usaha</span>
                    </button>
                  </div>
                ) : (
                  <div className="rounded-[16px] bg-white border border-[#DCE4F0] overflow-hidden shadow-sm">
                    <div className="p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="space-y-2 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[12px] font-semibold text-[#0052CC] bg-[#EBF1F8] px-2.5 py-0.5 rounded-[6px]">
                            {activeWorkspace.name}
                          </span>
                          <span className="text-[12px] text-[#475569]">
                            {activeWorkspace.isOwner
                              ? 'Anda adalah pemilik usaha ini.'
                              : 'Akses melalui undangan tim.'}
                          </span>
                        </div>

                        <h2 className="text-[22px] font-bold text-[#0B1528]">
                          Webzoka Stock
                        </h2>

                        {scenario === 'active' && (
                          <p className="inline-flex items-center gap-2 text-[14px] font-medium text-[#0B1528]">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                            <span>Stock Basic aktif hingga 16 Januari 2027.</span>
                          </p>
                        )}
                        {scenario === 'activating' && (
                          <p className="inline-flex items-center gap-2 text-[14px] font-medium text-[#002161]">
                            <Clock className="w-4 h-4 text-[#0052CC] shrink-0" aria-hidden="true" />
                            <span>
                              Pembayaran berhasil. Kami sedang mengaktifkan Stock untuk usaha
                              Anda. Anda tidak perlu membayar lagi.
                            </span>
                          </p>
                        )}
                        {scenario === 'unpaid_sandbox' && (
                          <p className="inline-flex items-center gap-2 text-[14px] font-medium text-amber-800">
                            <Clock className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                            <span>
                              Tagihan Stock Basic (Sandbox) belum dibayar. Simulasi
                              pembayaran, tidak ada uang yang ditagihkan.
                            </span>
                          </p>
                        )}
                      </div>

                      {/* Strict 1 Primary Action Button */}
                      <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                        {scenario === 'active' && (
                          <a
                            href="https://stock.webzoka.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="wz-btn-primary w-full sm:w-auto"
                          >
                            <span>Buka Stock</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </a>
                        )}
                        {scenario === 'activating' && (
                          <button
                            type="button"
                            onClick={() =>
                              handleActionFeedback('Memeriksa status aktivasi terbaru...')
                            }
                            className="wz-btn-primary w-full sm:w-auto"
                          >
                            <RefreshCw className="w-4 h-4" aria-hidden="true" />
                            <span>Periksa aktivasi</span>
                          </button>
                        )}
                        {scenario === 'unpaid_sandbox' && (
                          <button
                            type="button"
                            onClick={() => setScreen('billing')}
                            className="wz-btn-primary w-full sm:w-auto"
                          >
                            <span>Lanjutkan pembayaran</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="bg-[#F4F7FB] px-5 sm:px-7 py-3.5 border-t border-[#DCE4F0] flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#475569]">
                      <span>Pengelolaan paket, tagihan, dan anggota tim ada di tab Tagihan.</span>
                      <button
                        type="button"
                        onClick={() => setScreen('billing')}
                        className="font-semibold text-[#0052CC] hover:text-[#002161] cursor-pointer"
                      >
                        Lihat tagihan →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* --------------------------------------------------------------
                SCREEN 3: TAGIHAN DAN LANGGANAN (Focused Billing & Invoices)
               -------------------------------------------------------------- */}
            {screen === 'billing' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-[24px] sm:text-[28px] font-bold text-[#0B1528] tracking-tight">
                    Tagihan dan langganan
                  </h1>
                  <p className="mt-1 text-[14px] text-[#475569]">
                    Status paket aktif dan riwayat tagihan usaha Anda.
                  </p>
                </div>

                {/* Sandbox Clarity Notice */}
                {scenario === 'unpaid_sandbox' && (
                  <div className="rounded-[12px] bg-[#06132E] text-white px-4 py-3 text-[13px] flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#00A8F8] shrink-0" aria-hidden="true" />
                    <span>
                      <strong>Mode Sandbox:</strong> Simulasi pembayaran. Tidak ada uang
                      yang ditagihkan.
                    </span>
                  </div>
                )}

                {/* Single Focused Status Card */}
                <div className="rounded-[16px] bg-white border border-[#DCE4F0] p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <p className="text-[12px] font-semibold text-[#0052CC]">
                      USAHA MAJU JAYA · WEBZOKA STOCK
                    </p>
                    <h2 className="mt-1 text-[20px] font-bold text-[#0B1528]">
                      {scenario === 'active' && 'Stock Basic aktif hingga 16 Januari 2027'}
                      {scenario === 'activating' && 'Pembayaran diterima, aktivasi berlangsung'}
                      {scenario === 'unpaid_sandbox' && 'Tagihan Stock Basic belum dibayar'}
                      {scenario === 'empty' && 'Belum ada langganan aktif'}
                    </h2>
                    <p className="mt-1.5 text-[14px] text-[#475569] max-w-[560px]">
                      {scenario === 'activating'
                        ? 'Kami sedang mengaktifkan Stock untuk usaha Anda. Anda tidak perlu membayar lagi.'
                        : 'Nominal langganan Rp149.000 per bulan. Kelola pembaruan paket langsung dari halaman ini.'}
                    </p>
                  </div>

                  <div className="shrink-0">
                    {scenario === 'active' && (
                      <a
                        href="https://stock.webzoka.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wz-btn-primary w-full sm:w-auto"
                      >
                        <span>Buka Stock</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                    {scenario === 'activating' && (
                      <button
                        type="button"
                        onClick={() =>
                          handleActionFeedback('Memeriksa status aktivasi terbaru...')
                        }
                        className="wz-btn-primary w-full sm:w-auto"
                      >
                        <RefreshCw className="w-4 h-4" aria-hidden="true" />
                        <span>Periksa aktivasi</span>
                      </button>
                    )}
                    {(scenario === 'unpaid_sandbox' || scenario === 'empty') && (
                      <button
                        type="button"
                        onClick={() => setScenario('activating')}
                        className="wz-btn-primary w-full sm:w-auto"
                      >
                        <span>Lanjutkan pembayaran</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Responsive Invoices */}
                <div className="rounded-[16px] bg-white border border-[#DCE4F0] overflow-hidden">
                  <div className="px-5 sm:px-6 py-4 border-b border-[#DCE4F0]">
                    <h3 className="text-[16px] font-bold text-[#0B1528]">
                      Riwayat Tagihan
                    </h3>
                  </div>

                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left text-[14px]">
                      <thead className="bg-[#F4F7FB] text-[12px] font-semibold text-[#475569]">
                        <tr>
                          <th className="px-6 py-3">Nomor</th>
                          <th className="px-6 py-3">Tanggal</th>
                          <th className="px-6 py-3">Paket</th>
                          <th className="px-6 py-3">Nominal</th>
                          <th className="px-6 py-3">Status</th>
                          <th className="px-6 py-3 text-right">Rincian</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DCE4F0]">
                        {SYNTHETIC_INVOICES.map((inv) => (
                          <tr key={inv.id} className="hover:bg-[#F4F7FB]/60">
                            <td className="wz-tabular px-6 py-4 font-semibold text-[#0B1528]">
                              {inv.id}
                            </td>
                            <td className="px-6 py-4 text-[#475569]">{inv.date}</td>
                            <td className="px-6 py-4 text-[#0B1528]">{inv.plan}</td>
                            <td className="wz-tabular px-6 py-4 font-semibold text-[#0B1528]">
                              {inv.amount}
                            </td>
                            <td className="px-6 py-4">
                              <span className="rounded-[6px] bg-[#EBF1F8] px-2.5 py-1 text-[12px] font-semibold text-[#002161]">
                                {inv.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button
                                type="button"
                                onClick={() =>
                                  handleActionFeedback(`Mengunduh rincian ${inv.id}.txt`)
                                }
                                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0052CC] hover:text-[#002161] cursor-pointer"
                              >
                                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Unduh (.txt)</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="md:hidden divide-y divide-[#DCE4F0]">
                    {SYNTHETIC_INVOICES.map((inv) => (
                      <div key={inv.id} className="p-4 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="wz-tabular text-[13px] font-bold text-[#0B1528]">
                            {inv.id}
                          </span>
                          <span className="rounded-[6px] bg-[#EBF1F8] px-2 py-0.5 text-[11px] font-semibold text-[#002161]">
                            {inv.status}
                          </span>
                        </div>
                        <p className="text-[14px] text-[#0B1528]">{inv.plan}</p>
                        <div className="flex items-center justify-between text-[13px] text-[#475569]">
                          <span>{inv.date}</span>
                          <span className="wz-tabular font-bold text-[#0B1528]">
                            {inv.amount}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleActionFeedback(`Mengunduh rincian ${inv.id}.txt`)
                          }
                          className="w-full min-h-[44px] rounded-[10px] border border-[#DCE4F0] text-[13px] font-semibold text-[#002161] flex items-center justify-center gap-1.5"
                        >
                          <Download className="w-4 h-4" aria-hidden="true" />
                          <span>Unduh rincian tagihan (.txt)</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* --------------------------------------------------------------
                SCREEN 4: ANGGOTA TIM (Dedicated Sidebar Route)
               -------------------------------------------------------------- */}
            {screen === 'team' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-[24px] sm:text-[28px] font-bold text-[#0B1528] tracking-tight">
                      Anggota Tim
                    </h1>
                    <p className="mt-1 text-[14px] text-[#475569]">
                      Kelola operator dan hak akses untuk Usaha Maju Jaya secara terpisah
                      dari tagihan.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleActionFeedback('Preview: membuka dialog undang operator.')
                    }
                    className="wz-btn-primary w-full sm:w-auto !min-h-[44px]"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Undang operator</span>
                  </button>
                </div>

                <div className="rounded-[16px] bg-white border border-[#DCE4F0] divide-y divide-[#DCE4F0]">
                  <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[14px] font-semibold text-[#0B1528]">
                        Budi Santoso (Contoh)
                      </p>
                      <p className="text-[13px] text-[#475569]">
                        Pemilik Usaha · budi@usahamaju.com
                      </p>
                    </div>
                    <span className="rounded-[6px] bg-[#EBF1F8] px-2.5 py-1 text-[12px] font-semibold text-[#002161]">
                      Aktif
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* --------------------------------------------------------------
                SCREEN 4: BANTUAN (Consistent Status from Same Source as Aplikasi Saya)
               -------------------------------------------------------------- */}
            {screen === 'support' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-[24px] sm:text-[28px] font-bold text-[#0B1528] tracking-tight">
                    Bantuan
                  </h1>
                  <p className="mt-1 text-[14px] text-[#475569]">
                    Ringkasan status akun yang terverifikasi dan jalur dukungan resmi Webzoka.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-[16px] bg-white border border-[#DCE4F0] p-5 sm:p-6">
                    <h2 className="text-[16px] font-bold text-[#0B1528]">
                      Status Aplikasi Saat Ini
                    </h2>
                    <p className="mt-2 text-[14px] text-[#475569]">
                      {scenario === 'empty'
                        ? 'Belum ada aplikasi aktif untuk akun ini.'
                        : scenario === 'active'
                          ? 'Usaha Maju Jaya: Stock Basic aktif hingga 16 Januari 2027.'
                          : scenario === 'activating'
                            ? 'Usaha Maju Jaya: Pembayaran diterima, menunggu konfirmasi aktivasi.'
                            : 'Usaha Maju Jaya: Menunggu penyelesaian tagihan Sandbox.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setScreen('systems')}
                      className="mt-4 text-[13px] font-semibold text-[#0052CC] hover:text-[#002161] cursor-pointer"
                    >
                      Buka Aplikasi Saya →
                    </button>
                  </div>

                  <div className="rounded-[16px] bg-[#06132E] text-white p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div>
                      <h2 className="text-[16px] font-bold text-white">
                        Butuh bantuan aktivasi atau kendala akses?
                      </h2>
                      <p className="mt-1.5 text-[14px] text-[#CBD5E1]">
                        Sertakan nama usaha Anda saat menghubungi tim dukungan agar
                        pengecekan lebih cepat.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleActionFeedback('Preview: membuka chat WhatsApp dukungan Webzoka.')
                      }
                      className="wz-btn-primary w-full sm:w-auto self-start"
                    >
                      <span>Hubungi Bantuan Webzoka</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            )}
              </div>
            </main>
          </div>
      )}
    </div>
  )
}
