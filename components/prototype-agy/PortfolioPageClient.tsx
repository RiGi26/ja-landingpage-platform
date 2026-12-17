'use client'

import Image from 'next/image'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { waLink } from '@/constants/site'
import { CASE_STUDIES, type CaseStudy } from './portfolioData'

const HUB_URL = 'https://hub.webzoka.com'

type FilterKey = 'all' | 'website' | 'custom-system'

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'Semua Proyek' },
  { key: 'website', label: 'Website Bisnis & Edukasi' },
  { key: 'custom-system', label: 'Sistem Custom / LMS' },
]

export default function PortfolioPageClient({ preview = false }: { preview?: boolean }) {
  const home = preview ? '/prototype-agy/' : '/'
  const [filter, setFilter] = useState<FilterKey>('all')
  const [galleryIndices, setGalleryIndices] = useState<Record<string, number>>({
    'japanarena-website': 0,
    'japanarena-lms': 0,
  })

  const filteredStudies: CaseStudy[] =
    filter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.filterKey === filter)

  const waConsultUrl = waLink(
    'Halo tim Webzoka, saya melihat portofolio JapanArena dan ingin diskusi pembuatan website atau sistem custom.'
  )

  return (
    <div className="wz-proto min-h-screen flex flex-col justify-between">
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-white focus:p-4" href="#main-content">Langsung ke isi halaman</a>
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="mx-auto flex h-16 md:h-[68px] max-w-[1280px] items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12">
          <Link
            href={home}
            className="inline-flex items-center py-1 shrink-0"
            aria-label="Kembali ke beranda Webzoka"
          >
            <Image
              src="/images/prototype-agy/brand/WebzokaV2-transparent.png"
              alt="Webzoka System Solutions"
              width={2072}
              height={449}
              priority
              className="h-[26px] sm:h-[29px] md:h-[32px] w-auto object-contain"
            />
          </Link>

          <nav aria-label="Navigasi portofolio" className="hidden md:flex items-center gap-6 text-[15px] font-medium">
            <Link href={home + '#produk'} className="text-[#475569] hover:text-[#06132E] transition-colors">
              Produk
            </Link>
            <Link href={home + '#layanan'} className="text-[#475569] hover:text-[#06132E] transition-colors">
              Layanan
            </Link>
            <span className="text-[#0052CC] font-semibold">Portofolio</span>
            <Link href={home + '#harga'} className="text-[#475569] hover:text-[#06132E] transition-colors">
              Harga
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={home}
              className="hidden sm:inline-flex wz-btn-secondary !min-h-[44px] !px-3.5 text-[14px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Beranda</span>
            </Link>
            <Link
              href={preview ? '/prototype-agy/hub/' : HUB_URL + '/login'}
              className="wz-btn-primary !min-h-[44px] !px-4 text-[14px]"
            >
              <span>Masuk</span>
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 bg-white">
        {/* Light Editorial Hero Header (Option A) */}
        <section className="bg-[#F6F8FC] border-b border-[#E2E8F0] py-8 sm:py-14 md:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8 lg:px-12">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <Link
                href={home}
                className="inline-flex min-h-[44px] -my-2 items-center gap-2 text-[13px] font-semibold text-[#0052CC] hover:text-[#06132E] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Beranda</span>
              </Link>
              <span className="wz-tabular text-[11px] sm:text-[12px] font-semibold tracking-[0.06em] uppercase text-[#475569]">
                PORTOFOLIO &amp; STUDI KASUS
              </span>
            </div>

            <h1 className="wz-h1 text-[#06132E] max-w-[780px]">
              Portofolio Proyek &amp; Studi Kasus Klien.
            </h1>
            <p className="wz-lead mt-3 sm:mt-4 text-[#475569] max-w-[660px]">
              Kumpulan proyek website dan sistem custom yang dirancang dan dikembangkan
              Webzoka untuk menjawab kebutuhan operasional klien secara nyata.
            </p>

            {/* Category Filter Pills */}
            <div className="mt-6 sm:mt-8 flex flex-wrap gap-2">
              {FILTERS.map((item) => {
                const active = filter === item.key
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFilter(item.key)}
                    aria-pressed={active}
                    className={`min-h-[44px] px-4 rounded-full text-[13px] sm:text-[14px] font-semibold transition-colors cursor-pointer border ${
                      active
                        ? 'bg-[#06132E] text-white border-[#06132E]'
                        : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#CBD5E1] hover:text-[#06132E]'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        {/* Full Case Studies List with 4-Screen Interactive Galleries */}
        <section className="bg-white py-8 sm:py-14 md:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8 lg:px-12 space-y-6 sm:space-y-10 md:space-y-12">
            {filteredStudies.map((study) => {
              const activeImgIdx = galleryIndices[study.id] ?? 0
              const currentShot = study.gallery[activeImgIdx] ?? study.gallery[0]

              return (
                <article
                  key={study.id}
                  className="wz-card-rim rounded-[20px] bg-white border border-[#E2E8F0] p-4 sm:p-8 lg:p-10 shadow-[0_1px_3px_rgba(6,19,46,0.04)]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
                    {/* Left 7/12: Interactive 4-Screen Gallery */}
                    <div className="lg:col-span-7 min-w-0">
                      <div className="overflow-hidden rounded-[14px] border border-[#E2E8F0] bg-[#F6F8FC] aspect-[1902/915]">
                        <Image
                          key={currentShot.src}
                          src={currentShot.src}
                          alt={currentShot.alt}
                          width={currentShot.width}
                          height={currentShot.height}
                          className="wz-screen-swap block w-full h-full object-contain bg-white"
                        />
                      </div>

                      <div
                        role="tablist"
                        aria-label={`Tampilan layar ${study.title}`}
                        className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2"
                      >
                        {study.gallery.map((shot, sIdx) => {
                          const selected = activeImgIdx === sIdx
                          return (
                            <button
                              key={shot.id}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              onClick={() =>
                                setGalleryIndices((prev) => ({
                                  ...prev,
                                  [study.id]: sIdx,
                                }))
                              }
                              className={`min-h-[44px] px-3 rounded-[10px] text-[13px] font-semibold transition-colors cursor-pointer border truncate ${
                                selected
                                  ? 'bg-[#06132E] text-white border-[#06132E]'
                                  : 'bg-[#F6F8FC] text-[#475569] border-[#E2E8F0] hover:border-[#CBD5E1] hover:text-[#06132E]'
                              }`}
                            >
                              {shot.label}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Right 5/12: Needs -> Solution -> Outcomes */}
                    <div className="lg:col-span-5 min-w-0">
                      <p className="wz-tabular text-[12px] font-semibold tracking-[0.04em] text-[#0052CC]">
                        {study.index} / {study.category}
                      </p>
                      <h2 className="wz-h2 mt-2 text-[#06132E] !text-[24px] sm:!text-[30px]">
                        {study.title}
                      </h2>
                      <p className="mt-2.5 sm:mt-3 text-[15px] leading-relaxed text-[#475569]">
                        {study.summary}
                      </p>

                      <div className="mt-5 sm:mt-6 space-y-4 pt-4 sm:pt-5 border-t border-[#E2E8F0] text-[14px] leading-relaxed text-[#475569]">
                        <div>
                          <h3 className="text-[12px] font-bold tracking-[0.04em] text-[#06132E]">
                            KEBUTUHAN KLIEN
                          </h3>
                          <p className="mt-1">{study.needs}</p>
                        </div>
                        <div>
                          <h3 className="text-[12px] font-bold tracking-[0.04em] text-[#06132E]">
                            SOLUSI YANG DIBANGUN
                          </h3>
                          <p className="mt-1">{study.solution}</p>
                        </div>
                      </div>

                      <ul className="mt-5 space-y-2.5 pt-4 sm:pt-5 border-t border-[#E2E8F0]">
                        {study.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[14px] text-[#06132E]"
                          >
                            <Check
                              className="w-4 h-4 mt-0.5 text-[#0052CC] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row flex-wrap gap-3">
                        <a
                          href={waConsultUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="wz-btn-primary w-full sm:w-auto"
                        >
                          <span>Diskusikan Sistem Serupa</span>
                          <ArrowUpRight className="w-4 h-4 wz-arrow-shift" aria-hidden="true" />
                        </a>
                        {study.publicUrl && (
                          <a
                            href={study.publicUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="wz-btn-secondary w-full sm:w-auto"
                          >
                            <span>Kunjungi Situs</span>
                            <ArrowUpRight className="w-4 h-4 wz-arrow-shift" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* Bottom CTA Band matching Option A */}
        <section className="px-4 sm:px-6 md:px-8 lg:px-12 pb-10 sm:pb-14 bg-white">
          <div className="mx-auto max-w-[1280px] rounded-[20px] bg-[#06132E] px-5 py-8 sm:px-10 sm:py-10 text-white">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-[600px]">
                <p className="wz-tabular text-[12px] font-semibold tracking-[0.06em] uppercase text-[#60A5FA]">
                  PROYEK CUSTOM WEBZOKA
                </p>
                <h2 className="mt-2 text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-white">
                  Punya kebutuhan sistem atau website serupa?
                </h2>
                <p className="mt-2 text-[14px] sm:text-[15px] leading-relaxed text-[#CBD5E1]">
                  Sampaikan gambaran bisnis dan target penggunaan Anda untuk pemetaan alur awal bersama tim Webzoka.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href={waConsultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wz-btn-primary w-full sm:w-auto"
                >
                  <span>Konsultasi via WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 wz-arrow-shift" aria-hidden="true" />
                </a>
                <Link
                  href={home + '#produk'}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-white/25 bg-white/[0.06] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-white/12 w-full sm:w-auto"
                >
                  Lihat Webzoka Stock
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-[#E2E8F0] py-7">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#475569]">
          <p>© 2026 Webzoka System Solutions.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href={home} className="font-semibold text-[#06132E] hover:text-[#0052CC]">
              Kembali ke Beranda
            </Link>
            <Link href="/kebijakan-privasi/" className="hover:text-[#06132E]">
              Kebijakan Privasi
            </Link>
            <Link href="/syarat-ketentuan/" className="hover:text-[#06132E]">
              Syarat &amp; Ketentuan
            </Link>
            <button
              type="button"
              onClick={(event) => {
                document.dispatchEvent(
                  new CustomEvent('webzoka:privacy-preferences', {
                    detail: { opener: event.currentTarget },
                  })
                )
              }}
              className="text-left text-[#475569] hover:text-[#06132E] transition-colors cursor-pointer"
            >
              Pilihan Privasi
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}
