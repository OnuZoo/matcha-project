// Pembantu format tanggal (bahasa Indonesia, zona waktu Jakarta).
const TZ = 'Asia/Jakarta'

export const tanggal = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ,
  })

export const tanggalJam = (iso) =>
  new Date(iso).toLocaleString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit', timeZone: TZ,
  }) + ' WIB'

export const jam = (iso) =>
  new Date(iso)
    .toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: TZ })
    .replace('.', ':') + ' WIB'

// { hari: '18', bulan: 'DES' } untuk kotak tanggal
export const hariBulan = (iso) => {
  const d = new Date(iso)
  return {
    hari: d.toLocaleDateString('id-ID', { day: 'numeric', timeZone: TZ }),
    bulan: d.toLocaleDateString('id-ID', { month: 'short', timeZone: TZ }).toUpperCase(),
  }
}

// Berapa hari lagi dari sekarang (bisa negatif).
export const selisihHari = (iso) => (new Date(iso).getTime() - Date.now()) / 864e5

// Pecah satu butir misi: "Judul (Dimensi X): uraian" -> { judul, dimensi, uraian }
export function pecahMisi(teks = '') {
  const i = teks.indexOf(':')
  if (i === -1) {
    const kata = teks.split(' ')
    return { judul: kata.slice(0, 5).join(' '), dimensi: '', uraian: teks }
  }
  let judul = teks.slice(0, i).trim()
  const uraian = teks.slice(i + 1).trim()
  const dim = judul.match(/\(([^)]+)\)\s*$/)
  if (dim) judul = judul.replace(/\s*\([^)]+\)\s*$/, '')
  return { judul, dimensi: dim ? dim[1] : '', uraian }
}

export const potong = (teks = '', n = 150) =>
  teks.length > n ? `${teks.slice(0, n).replace(/\s+\S*$/, '')}…` : teks
