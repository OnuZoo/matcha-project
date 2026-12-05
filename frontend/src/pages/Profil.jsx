import { Galat, Memuat } from '../components/Status'
import { useFetch } from '../hooks/useFetch'
import { useTitle } from '../hooks/useTitle'

export default function Profil() {
  useTitle('Profil')
  const profil = useFetch('/api/profil/')
  const pengurus = useFetch('/api/pengurus/')

  return (
    <section>
      <h1>Profil</h1>
      {profil.loading && <Memuat />}
      {profil.error && <Galat error={profil.error} />}
      {profil.data && (
        <>
          <h2>Tentang</h2>
          <p className="teks">{profil.data.tentang}</p>
          <h2>Sejarah</h2>
          <p className="teks">{profil.data.sejarah}</p>
          <h2>Visi</h2>
          <p className="teks">{profil.data.visi}</p>
          <h2>Misi</h2>
          <ol>
            {profil.data.misi.map((m, i) => <li key={i}>{m}</li>)}
          </ol>
        </>
      )}

      <h2>Pengurus</h2>
      {pengurus.loading && <Memuat />}
      {pengurus.error && <Galat error={pengurus.error} />}
      <div className="grid">
        {pengurus.data?.map((p) => (
          <article key={p.id} className="kartu">
            {p.foto && <img src={p.foto} alt={`Foto ${p.nama}`} />}
            <h3>{p.nama}</h3>
            <p>{p.jabatan}</p>
            <p className="kecil">Periode: {p.periode}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
