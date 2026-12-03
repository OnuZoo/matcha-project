import { useTitle } from '../hooks/useTitle'

export default function Berita() {
  useTitle('Berita')
  return (
    <section>
      <h1>Berita</h1>
      <p className="catatan">TODO: daftar 6 per halaman, pencarian, ?page= dan ?q= di URL. Data: GET /api/berita/?page=&search=.</p>
    </section>
  )
}
