const envApi = (import.meta.env.VITE_API_BASE || import.meta.env.VITE_API_URL || '').trim()

export const API_BASE = envApi
  ? envApi.replace(/\/+$/, '')
  : `${window.location.protocol}//${window.location.hostname}:8000`

// Satu tempat untuk data identitas situs.
export const SITE = {
  nama: 'SMP Muhammadiyah 3 Sukolilo',
  singkat: 'SMP Muga Sukolilo',
  induk: 'PDM Kabupaten Pati',
  // Dipakai di hero, "usia" sekolah, dan bagian visi (sumber: data seed README).
  berdiri: 1979,
  pilar: ['Berakhlak', 'Berilmu', 'Berteknologi'],
}

// Gambar contoh (public/img). Ganti file-nya atau isi gambar lewat admin Django.
export const GAMBAR = {
  hero: '/img/hero.svg',
  kelas: '/img/kelas.svg',
  peta: '/img/peta.svg',
}

// Kalimat sambutan kepala sekolah (halaman Profil).
// TODO: ini teks contoh, ganti dengan sambutan asli dari kepala sekolah.
export const SAMBUTAN = [
  "Assalamu'alaikum warahmatullahi wabarakatuh.",
  'Puji syukur kita panjatkan ke hadirat Allah SWT. Selamat datang di website SMP Muhammadiyah 3 Sukolilo. Melalui website ini, kami ingin memperkenalkan sekolah, program pembelajaran, kegiatan, dan prestasi peserta didik kepada masyarakat.',
  'Kami berkomitmen membentuk generasi yang berakhlak mulia, berilmu, dan berteknologi, dengan landasan nilai-nilai Islam dan semangat Muhammadiyah. Semoga sekolah ini terus menjadi tempat tumbuh yang baik bagi putra-putri kita.',
  "Wassalamu'alaikum warahmatullahi wabarakatuh.",
]
