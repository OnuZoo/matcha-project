import { useTitle } from '../hooks/useTitle'

export default function Agenda() {
  useTitle('Agenda')
  return (
    <section>
      <h1>Agenda</h1>
      <p className="catatan">TODO: agenda akan datang dan sudah terlaksana, dipisah. Data: GET /api/agenda/?waktu=akan-datang dan ?waktu=selesai.</p>
    </section>
  )
}
