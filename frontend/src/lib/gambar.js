// Gambar contoh bergilir: dipakai bila data dari API belum punya gambar.
// Ganti dengan foto asli dengan menimpa file di public/img/ atau unggah lewat admin.
const JUMLAH = { berita: 5, layanan: 4, orang: 4 }

export const contoh = (jenis, i = 0) => `/img/${jenis}-${(i % JUMLAH[jenis]) + 1}.svg`
