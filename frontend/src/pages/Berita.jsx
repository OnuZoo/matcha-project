import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Galat, Memuat } from '../components/Status'
import { useFetch } from '../hooks/useFetch'
import { useTitle } from '../hooks/useTitle'
import { tanggal } from '../lib/format'

export default function Berita() {
  useTitle('Berita')
  // Halaman dan kata kunci disimpan di URL: /berita?page=2&q=pengajian
  const [params, setParams] = useSearchParams()
  const page = Number(params.get('page')) || 1
  const q = params.get('q') || ''
  const [kata, setKata] = useState(q)

  const { data, loading, error } = useFetch(
    `/api/berita/?page=${page}&search=${encodeURIComponent(q)}`,
  )

  function cari(e) {
    e.preventDefault()
    const baru = {}
    if (kata.trim()) baru.q = kata.trim()
    setParams(baru) // kembali ke halaman 1
  }

  function ke(halaman) {
    const baru = {}
    if (q) baru.q = q
    if (halaman > 1) baru.page = halaman
    setParams(baru)
  }

  return (
    <section>
      <h1>Berita</h1>

      <form onSubmit={cari} className="cari" role="search">
        <input
          type="search"
          value={kata}
          onChange={(e) => setKata(e.target.value)}
          placeholder="Cari berita…"
          aria-label="Cari berita"
        />
        <button type="submit">Cari</button>
      </form>

      {loading && <Memuat />}
      {error && <Galat error={error} />}
      {data?.results.length === 0 && <p>Tidak ada berita yang cocok.</p>}

      <div className="grid">
        {data?.results.map((b) => (
          <article key={b.id} className="kartu">
            {b.gambar_sampul && <img src={b.gambar_sampul} alt="" />}
            <h3><Link to={`/berita/${b.slug}`}>{b.judul}</Link></h3>
            <p className="kecil">{tanggal(b.tanggal_terbit)}</p>
            <p>{b.ringkasan}</p>
          </article>
        ))}
      </div>

      {data && (
        <nav className="paginasi" aria-label="Halaman berita">
          <button type="button" disabled={!data.previous} onClick={() => ke(page - 1)}>
            ← Sebelumnya
          </button>
          <span> Halaman {page} dari {Math.max(1, Math.ceil(data.count / 6))} </span>
          <button type="button" disabled={!data.next} onClick={() => ke(page + 1)}>
            Berikutnya →
          </button>
        </nav>
      )}
    </section>
  )
}
