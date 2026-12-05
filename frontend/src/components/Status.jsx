// Tampilan seragam untuk state loading dan error (syarat B3).
export function Memuat({ teks = 'Memuat…' }) {
  return <p className="status" role="status">{teks}</p>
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
