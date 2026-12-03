import { useParams } from 'react-router-dom'
import { useTitle } from '../hooks/useTitle'

export default function LayananDetail() {
  const { slug } = useParams()
  useTitle(slug)
  return (
    <section>
      <h1>{slug}</h1>
      <p className="catatan">TODO: detail layanan. Data: GET /api/layanan/{slug}/. Jika 404, tampilkan NotFound.</p>
    </section>
  )
}
