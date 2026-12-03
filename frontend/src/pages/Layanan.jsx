import { useTitle } from '../hooks/useTitle'

export default function Layanan() {
  useTitle('Layanan')
  return (
    <section>
      <h1>Layanan</h1>
      <p className="catatan">TODO: daftar kartu layanan/program. Data: GET /api/layanan/.</p>
    </section>
  )
}
