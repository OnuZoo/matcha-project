import { useParams } from 'react-router-dom'
import { useTitle } from '../hooks/useTitle'

export default function BeritaDetail() {
  const { slug } = useParams()
  useTitle(slug)
  return (
    <section>
      <h1>{slug}</h1>
      <p className="catatan">TODO: detail berita + beberapa berita lain. Data: GET /api/berita/{slug}/. Jika 404, tampilkan NotFound. Judul tab = judul berita.</p>
    </section>
  )
}
