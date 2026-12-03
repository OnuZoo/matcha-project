import { Galat, Memuat } from '../components/Status'
import { useFetch } from '../hooks/useFetch'
import { useTitle } from '../hooks/useTitle'

// Uji sambungan FE -> BE: halaman ini memanggil GET /api/profil/.
// Sebelum endpoint itu ada, yang tampil adalah state error. Itu normal.
export default function Beranda() {
  useTitle('')
  const { data, loading, error } = useFetch('/api/profil/')

  if (loading) return <Memuat />
  if (error) return <Galat error={error} />

  return (
    <section>
      <h1>{data.nama}</h1>
      <p>{data.tagline}</p>
      {/* TODO B1: hero, 3 angka penting, 3 layanan, 3 berita, 3 agenda */}
    </section>
  )
}
