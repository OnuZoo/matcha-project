import { useNavigate } from 'react-router-dom'
import { clearToken } from '../lib/auth'
import { useTitle } from '../hooks/useTitle'

export default function Kelola() {
  useTitle('Kelola')
  const navigate = useNavigate()

  function keluar() {
    clearToken()
    navigate('/masuk')
  }

  return (
    <section>
      <h1>Kelola</h1>
      <button type="button" onClick={keluar}>Keluar</button>
      <p className="catatan">
        TODO B2: tabel berita (termasuk draf), tambah/ubah/hapus berita dengan unggah gambar
        (FormData), daftar pesan masuk, tombol tandai sudah dibaca.
        API: /api/kelola/berita/ dan /api/kelola/pesan/ (api(path, {'{ auth: true }'})).
      </p>
    </section>
  )
}
