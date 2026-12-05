import { Link } from 'react-router-dom'
import { Galat, Memuat } from '../components/Status'
import { useFetch } from '../hooks/useFetch'
import { useTitle } from '../hooks/useTitle'

export default function Layanan() {
  useTitle('Layanan')
  const { data, loading, error } = useFetch('/api/layanan/')

  return (
    <section>
      <h1>Layanan & Program</h1>
      {loading && <Memuat />}
      {error && <Galat error={error} />}
      <div className="grid">
        {data?.map((l) => (
          <article key={l.id} className="kartu">
            {l.gambar && <img src={l.gambar} alt="" />}
            <h3><Link to={`/layanan/${l.slug}`}>{l.nama}</Link></h3>
            <p>{l.ringkasan}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
