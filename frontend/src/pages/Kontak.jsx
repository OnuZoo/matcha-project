import { useTitle } from '../hooks/useTitle'

export default function Kontak() {
  useTitle('Kontak')
  return (
    <section>
      <h1>Kontak</h1>
      <p className="catatan">TODO: alamat, jam layanan, formulir kirim ke POST /api/pesan/. Error validasi tampil di bawah field.</p>
    </section>
  )
}
