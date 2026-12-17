export type CaseStudyGalleryItem = {
  id: string
  label: string
  src: string
  width: number
  height: number
  alt: string
}

export type CaseStudy = {
  id: string
  index: string
  filterKey: 'website' | 'custom-system'
  category: string
  title: string
  client: string
  summary: string
  gallery: CaseStudyGalleryItem[]
  highlights: string[]
  needs: string
  solution: string
  publicUrl?: string
}

export const JAPANARENA_URL = 'https://japanarena.id'

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'japanarena-website',
    index: '01',
    filterKey: 'website',
    category: 'PROYEK KLIEN / PENGEMBANGAN WEBSITE',
    title: 'JapanArena Website',
    client: 'JapanArena',
    summary:
      'Website resmi pendidikan bahasa Jepang yang menyajikan program persiapan JLPT, bukti kelulusan, peta perjalanan belajar, dan pilihan kelas secara terstruktur.',
    gallery: [
      {
        id: 'home',
        label: 'Beranda',
        src: '/images/prototype-agy/japanarena-web/01-homepage.jpg',
        width: 1895,
        height: 911,
        alt: 'Tampilan beranda utama JapanArena Website',
      },
      {
        id: 'lulus',
        label: 'Kelulusan',
        src: '/images/prototype-agy/japanarena-web/02-lulus.jpg',
        width: 1895,
        height: 911,
        alt: 'Halaman informasi kelulusan siswa JapanArena',
      },
      {
        id: 'journey',
        label: 'Alur Belajar',
        src: '/images/prototype-agy/japanarena-web/03-journey.jpg',
        width: 1902,
        height: 863,
        alt: 'Visualisasi tahapan belajar di JapanArena Website',
      },
      {
        id: 'kelas',
        label: 'Program Kelas',
        src: '/images/prototype-agy/japanarena-web/04-kartu_kelas.jpg',
        width: 1902,
        height: 915,
        alt: 'Daftar kartu program kelas bahasa Jepang di JapanArena',
      },
    ],
    highlights: [
      'Hirarki informasi program JLPT yang mudah dipahami calon peserta',
      'Penyajian alur belajar dan katalog kelas yang rapi di berbagai ukuran layar',
      'Jalur navigasi langsung menuju pendaftaran dan portal belajar siswa',
    ],
    needs:
      'Klien membutuhkan situs publik yang kredibel dan terstruktur agar calon peserta dapat mempelajari kurikulum, tahapan belajar, dan pilihan kelas bahasa Jepang sebelum mendaftar.',
    solution:
      'Webzoka merancang dan mengembangkan website berorientasi konversi dengan struktur informasi bertahap, kecepatan muat optimal, serta integrasi akses ke ekosistem belajar klien.',
    publicUrl: JAPANARENA_URL,
  },
  {
    id: 'japanarena-lms',
    index: '02',
    filterKey: 'custom-system',
    category: 'PROYEK KLIEN / SISTEM PEMBELAJARAN CUSTOM',
    title: 'JapanArena Learning Platform (LMS)',
    client: 'JapanArena',
    summary:
      'Platform pembelajaran custom yang mendukung misi harian siswa, materi per bab, latihan flashcard spaced repetition, hingga simulasi Try Out JLPT.',
    gallery: [
      {
        id: 'dashboard',
        label: 'Dashboard Siswa',
        src: '/images/prototype-agy/japanarena-lms/01-dashboard_siswa.jpg',
        width: 1902,
        height: 915,
        alt: 'Dashboard siswa JapanArena Academy LMS',
      },
      {
        id: 'portal',
        label: 'Portal Materi',
        src: '/images/prototype-agy/japanarena-lms/02-interface-portal.jpg',
        width: 1902,
        height: 915,
        alt: 'Antarmuka portal materi belajar JapanArena LMS',
      },
      {
        id: 'flashcard',
        label: 'Flashcard',
        src: '/images/prototype-agy/japanarena-lms/03-flash-card.jpg',
        width: 1902,
        height: 915,
        alt: 'Modul latihan flashcard kosakata bahasa Jepang',
      },
      {
        id: 'tryout',
        label: 'Try Out JLPT',
        src: '/images/prototype-agy/japanarena-lms/04-tryout.jpg',
        width: 1902,
        height: 917,
        alt: 'Halaman ujian simulasi Try Out JLPT di JapanArena LMS',
      },
    ],
    highlights: [
      'Dashboard kesiapan ujian (readiness score), misi harian, dan progres bab',
      'Modul latihan interaktif: materi terstruktur, flashcard kosakata, dan Try Out',
      'Dikembangkan khusus sebagai proyek custom sesuai metode pengajaran klien',
    ],
    needs:
      'Lembaga membutuhkan ruang belajar digital khusus yang menyatukan materi per bab, hafalan kosakata harian, dan simulasi ujian JLPT dalam satu akun siswa.',
    solution:
      'Webzoka membangun sistem LMS custom yang dirancang mengikuti kurikulum klien, dilengkapi pemantauan progres belajar dan pengalaman latihan yang responsif.',
  },
]
