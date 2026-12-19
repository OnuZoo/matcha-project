// Tampilan seragam untuk state loading dan error (syarat B3).
export function Memuat({ teks = 'Memuat…' }) {
  return (
    <p className="status" role="status">
      <span className="spinner" aria-hidden="true" />
      {teks}
    </p>
  )
}

export function Galat({ error }) {
  return (
    <p className="status galat" role="alert">
      {error?.status === 0
        ? 'API tidak dapat dihubungi. Periksa koneksi, atau coba lagi sebentar lagi.'
        : error?.message || 'Terjadi kesalahan.'}
    </p>
  )
}

// Rangka (skeleton) saat data dimuat. kolom = jumlah kotak.
export function Rangka({ jumlah = 3, tinggi = '14rem' }) {
  return (
    <div className="grid-halaman" role="status" aria-label="Memuat">
      {Array.from({ length: jumlah }, (_, i) => (
        <div key={i} className="rangka" style={{ minHeight: tinggi }} />
      ))}
    </div>
  )
}
