import { useMemo } from 'react'
import { KartuLayanan } from '../components/Kartu'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { Galat, Rangka } from '../components/Status'
import { useFetch } from '../hooks/useFetch'
import { useTitle } from '../hooks/useTitle'
import './Layanan.css'

function ekstrakList(payload) {
  if (Array.isArray(payload)) return payload
  return payload?.results ?? []
}

export default function Layanan() {
  useTitle('Layanan')
  const { data, loading, error } = useFetch('/api/layanan/')

  const daftar = ekstrakList(data)
  const programUnggulan = useMemo(
    () => daftar.filter((item) => item.kategori === 'unggulan'),
    [daftar],
  )
  const programBermutu = useMemo(
    () => daftar.filter((item) => item.kategori === 'bermutu'),
    [daftar],
  )

  return (
    <>
      <PageHero
        remah={[{ label: 'Layanan' }]}
        judul={<>Layanan &amp; <em>program</em></>}
        deskripsi="Pembelajaran, pembinaan karakter, dan pengembangan bakat peserta didik."
      />
      <div className="container page-body">
        {loading && <Rangka jumlah={4} tinggi="22rem" />}
        {error && <Galat error={error} />}
        {!loading && !error && daftar.length === 0 && (
          <p className="kosong">Belum ada layanan.</p>
        )}

        {!loading && !error && programUnggulan.length > 0 && (
          <section className="layanan-blok" aria-label="Program Unggulan">
            <div className="layanan-head">
              <div>
                <span className="eyebrow">Pilar Utama</span>
                <h2 className="layanan-judul" title="Program Unggulan Sekolah">
                  Program <em>Unggulan</em>
                </h2>
              </div>
              <span className="layanan-count">{programUnggulan.length} Program</span>
            </div>

            <div className="grid-halaman empat">
              {programUnggulan.map((l, i) => (
                <Reveal key={l.id ?? l.slug ?? i} delay={(i % 4) * 90} className="rev-penuh">
                  <div title={`${l.nama} — ${l.ringkasan}`}>
                    <KartuLayanan l={l} i={i} unggulan={i === 0} />
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {!loading && !error && programBermutu.length > 0 && (
          <section className="bermutu-panel" aria-label="Program BERMUTU">
            <div className="bermutu-head">
              <div>
                <span className="bermutu-kicker">Agenda &amp; Pembiasaan</span>
                <h2 className="bermutu-judul" title="Program BERMUTU Sekolah">
                  Program BERMUTU
                </h2>
                <p className="bermutu-sub">
                  Rangkaian kegiatan pembiasaan, penguatan literasi, asesmen, hingga agenda tahunan sekolah.
                </p>
              </div>
              <div className="bermutu-badge-total" title="Jumlah Program BERMUTU aktif">
                <strong>{programBermutu.length}</strong>
                <span>Agenda Aktif</span>
              </div>
            </div>

            <div className="bermutu-grid">
              {programBermutu.map((item, idx) => (
                <article
                  key={item.id ?? item.slug ?? idx}
                  className="bermutu-kartu"
                  title={`${item.nama} — ${item.ringkasan}`}
                >
                  <div className="bermutu-kartu-atas">
                    <span className="bermutu-no">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="bermutu-pill">BERMUTU</span>
                  </div>
                  <h3 title={item.nama}>{item.nama}</h3>
                  <p title={item.ringkasan}>{item.ringkasan}</p>
                  {item.slug && (
                    <a
                      href={`/layanan/${item.slug}`}
                      className="bermutu-aksi"
                      title={`Lihat detail ${item.nama}`}
                    >
                      Lihat detail <span>↗</span>
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
