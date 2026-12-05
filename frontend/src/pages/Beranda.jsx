import { Link } from 'react-router-dom'
import { Galat, Memuat } from '../components/Status'
import { useFetch } from '../hooks/useFetch'
import { useTitle } from '../hooks/useTitle'
import { tanggal, tanggalJam } from '../lib/format'

export default function Beranda() {
  useTitle('')
  const profil = useFetch('/api/profil/')
  const layanan = useFetch('/api/layanan/')
  const berita = useFetch('/api/berita/')
  const agenda = useFetch('/api/agenda/?waktu=akan-datang')

  return (
    <>
      <section className="hero">
        {profil.loading && <Memuat />}
        {profil.error && <Galat error={profil.error} />}
        {profil.data && (
          <>
            {profil.data.gambar_utama && <img src={profil.data.gambar_utama} alt="" />}
            <h1>{profil.data.nama}</h1>
            <p>{profil.data.tagline}</p>
            <ul className="angka-penting">
              {profil.data.angka_penting.map((a) => (
                <li key={a.label}>
                  <strong>{a.nilai}</strong> <span>{a.label}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section>
        <h2>Layanan & Program</h2>
        {layanan.loading && <Memuat />}
        {layanan.error && <Galat error={layanan.error} />}
        <div className="grid">
          {layanan.data?.slice(0, 3).map((l) => (
            <article key={l.id} className="kartu">
              {l.gambar && <img src={l.gambar} alt="" />}
              <h3><Link to={`/layanan/${l.slug}`}>{l.nama}</Link></h3>
              <p>{l.ringkasan}</p>
            </article>
          ))}
        </div>
        <p><Link to="/layanan">Lihat semua layanan</Link></p>
      </section>

      <section>
        <h2>Berita Terbaru</h2>
        {berita.loading && <Memuat />}
        {berita.error && <Galat error={berita.error} />}
        <div className="grid">
          {berita.data?.results.slice(0, 3).map((b) => (
            <article key={b.id} className="kartu">
              {b.gambar_sampul && <img src={b.gambar_sampul} alt="" />}
              <h3><Link to={`/berita/${b.slug}`}>{b.judul}</Link></h3>
              <p className="kecil">{tanggal(b.tanggal_terbit)}</p>
              <p>{b.ringkasan}</p>
            </article>
          ))}
        </div>
        <p><Link to="/berita">Lihat semua berita</Link></p>
      </section>

      <section>
        <h2>Agenda Mendatang</h2>
        {agenda.loading && <Memuat />}
        {agenda.error && <Galat error={agenda.error} />}
        {agenda.data?.length === 0 && <p>Belum ada agenda mendatang.</p>}
        <ul>
          {agenda.data?.slice(0, 3).map((a) => (
            <li key={a.id}>
              <strong>{a.nama}</strong> — {tanggalJam(a.waktu_mulai)}, {a.tempat}
            </li>
          ))}
        </ul>
        <p><Link to="/agenda">Lihat semua agenda</Link></p>
      </section>
    </>
  )
}
