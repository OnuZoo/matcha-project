import { KartuLayanan } from '../components/Kartu'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { Galat, Rangka } from '../components/Status'
import { useFetch } from '../hooks/useFetch'
import { useTitle } from '../hooks/useTitle'
import './Layanan.css'

export default function Layanan() {
  useTitle('Layanan')
  const { data, loading, error } = useFetch('/api/layanan/')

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
        {data?.length === 0 && <p className="kosong">Belum ada layanan.</p>}
        <div className="grid-halaman empat">
          {data?.map((l, i) => (
            <Reveal key={l.id} delay={(i % 4) * 90} className="rev-penuh">
              <KartuLayanan l={l} i={i} unggulan={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </>
  )
}
