import { Galat, Memuat } from '../components/Status'
import { useFetch } from '../hooks/useFetch'
import { useTitle } from '../hooks/useTitle'
import { tanggalJam } from '../lib/format'

function Daftar({ judul, path, kosong }) {
  const { data, loading, error } = useFetch(path)
  return (
    <section>
      <h2>{judul}</h2>
      {loading && <Memuat />}
      {error && <Galat error={error} />}
      {data?.length === 0 && <p>{kosong}</p>}
      <ul>
        {data?.map((a) => (
          <li key={a.id}>
            <strong>{a.nama}</strong>
            <br />
            <span className="kecil">{tanggalJam(a.waktu_mulai)} · {a.tempat}</span>
            {a.keterangan && <p>{a.keterangan}</p>}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Agenda() {
  useTitle('Agenda')
  return (
    <>
      <h1>Agenda</h1>
      <Daftar judul="Akan datang" path="/api/agenda/?waktu=akan-datang" kosong="Belum ada agenda mendatang." />
      <Daftar judul="Sudah terlaksana" path="/api/agenda/?waktu=selesai" kosong="Belum ada agenda yang terlaksana." />
    </>
  )
}
