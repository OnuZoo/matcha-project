import { Link } from 'react-router-dom'
import { useTitle } from '../hooks/useTitle'

export default function NotFound() {
  useTitle('Halaman tidak ditemukan')
  return (
    <section>
      <h1>Halaman tidak ditemukan</h1>
      <p>Alamat yang Anda buka tidak ada atau sudah dipindahkan.</p>
      <p><Link to="/">Kembali ke beranda</Link></p>
    </section>
  )
}
