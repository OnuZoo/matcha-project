import Gambar from '../components/Gambar'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { Galat, Memuat } from '../components/Status'
import { GAMBAR, SAMBUTAN } from '../config'
import { useFetch } from '../hooks/useFetch'
import { useTitle } from '../hooks/useTitle'
import { contoh } from '../lib/gambar'
import { pecahMisi } from '../lib/format'
import './Profil.css'

export default function Profil() {
  useTitle('Profil')
  const profil = useFetch('/api/profil/')
  const pengurus = useFetch('/api/pengurus/')
  const p = profil.data
  const kepala =
    pengurus.data?.find((x) => /kepala sekolah/i.test(x.jabatan) && !/wakil|waka/i.test(x.jabatan)) ??
    pengurus.data?.[0]

  return (
    <>
      <PageHero
        remah={[{ label: 'Profil' }]}
        judul={<>Profil <em>sekolah</em></>}
        deskripsi={p?.tentang ? undefined : 'Mengenal sejarah, visi, dan misi kami.'}
      />

      <section className="sambutan">
        <div className="container sambutan-grid">
          <Reveal variant="kiri" className="sambutan-foto">
            <div className="bingkai">
              <div className="potret"><Gambar src={kepala?.foto} cadangan={contoh('orang', 0)} alt={kepala ? `Foto ${kepala.nama}` : 'Kepala sekolah'} loading="eager" /></div>
            </div>
          </Reveal>
          <Reveal variant="kanan" className="sambutan-teks">
            <span className="eyebrow">Sambutan</span>
            <h2>Sambutan <em>Kepala Sekolah</em></h2>
            <div className="sambutan-isi">
              {SAMBUTAN.map((t, i) => <p key={i}>{t}</p>)}
            </div>
            <div className="tanda-tangan">
              <strong>{kepala?.nama ?? 'Kepala Sekolah'}</strong>
              <span>{kepala?.jabatan ?? 'Kepala Sekolah'}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container page-body">
        {profil.loading && <Memuat />}
        {profil.error && <Galat error={profil.error} />}
        {p && (
          <div className="profil-grid">
            <div>
              <Reveal>
                <h2 className="sub-judul">Tentang</h2>
                <p className="teks prosa">{p.tentang}</p>
              </Reveal>
              <Reveal>
                <h2 className="sub-judul">Sejarah</h2>
                <p className="teks prosa">{p.sejarah}</p>
              </Reveal>
              <Reveal>
                <h2 className="sub-judul">Misi</h2>
                <ol className="misi-list">
                  {p.misi.map((m, i) => {
                    const x = pecahMisi(m)
                    return (
                      <li key={i}>
                        <strong>{x.judul}{x.dimensi && <span className="kecil"> · {x.dimensi}</span>}</strong>
                        {x.uraian}
                      </li>
                    )
                  })}
                </ol>
              </Reveal>
            </div>
            <aside>
              <Reveal variant="kanan">
                <div className="foto-profil">
                  <Gambar src={p.gambar_utama} cadangan={GAMBAR.kelas} alt="" />
                </div>
                <div className="kartu-visi">
                  <h3>Visi</h3>
                  <p>{p.visi}</p>
                </div>
              </Reveal>
            </aside>
          </div>
        )}
      </div>
    </>
  )
}
