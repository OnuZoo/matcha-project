import { Link, useParams } from 'react-router-dom'
import { Galat, Memuat } from '../components/Status'
import { useFetch } from '../hooks/useFetch'
import { useTitle } from '../hooks/useTitle'
import NotFound from './NotFound'

export default function LayananDetail() {
  const { slug } = useParams()
  const { data, loading, error } = useFetch(`/api/layanan/${slug}/`)
  useTitle(data?.nama || 'Layanan')

  if (loading) return <Memuat />
  if (error?.status === 404) return <NotFound />
  if (error) return <Galat error={error} />

  return (
    <article>
      <h1>{data.nama}</h1>
      {data.gambar && <img src={data.gambar} alt="" />}
      <p><em>{data.ringkasan}</em></p>
      <p className="teks">{data.deskripsi}</p>
      <p><Link to="/layanan">← Semua layanan</Link></p>
    </article>
  )
}
