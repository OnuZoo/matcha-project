import { useTitle } from '../hooks/useTitle'

export default function Profil() {
  useTitle('Profil')
  return (
    <section>
      <h1>Profil</h1>
      <p className="catatan">TODO: tentang, sejarah, visi, misi (daftar bernomor), kartu pengurus. Data: GET /api/profil/ dan /api/pengurus/.</p>
    </section>
  )
}
