import { Link, useParams } from 'react-router-dom'
import { Galat, Memuat } from '../components/Status'
import { useFetch } from '../hooks/useFetch'
import { useTitle } from '../hooks/useTitle'
import { tanggal } from '../lib/format'
import NotFound from './NotFound'

export default function BeritaDetail() {
  const { slug } = useParams()
  const { data, loading, error } = useFetch(`/api/berita/${slug}/`)
  const lain = useFetch('/api/berita/')
  useTitle(data?.judul || 'Berita')

  if (loading) return <Memuat />
  if (error?.status === 404) return <NotFound />
  if (error) return <Galat error={error} />

  const lainnya = lain.data?.results.filter((b) => b.slug !== slug).slice(0, 3) ?? []

  return (
    <>
      <article>
        <h1>{data.judul}</h1>
        <p className="kecil">{tanggal(data.tanggal_terbit)}</p>
        {data.gambar_sampul && <img src={data.gambar_sampul} alt="" />}
        <div className="teks">{data.isi}</div>
      </article>

      {lainnya.length > 0 && (
        <aside>
          <h2>Berita lainnya</h2>
          <ul>
            {lainnya.map((b) => (
              <li key={b.id}><Link to={`/berita/${b.slug}`}>{b.judul}</Link></li>
            ))}
          </ul>
        </aside>
      )}
      <p><Link to="/berita">← Semua berita</Link></p>
    </>
  )
}
