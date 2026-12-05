import { useState } from 'react'
import { Galat, Memuat } from '../components/Status'
import { useFetch } from '../hooks/useFetch'
import { useTitle } from '../hooks/useTitle'
import { api } from '../lib/api'

const KOSONG = { nama: '', email: '', subjek: '', pesan: '' }

export default function Kontak() {
  useTitle('Kontak')
  const profil = useFetch('/api/profil/')
  const [form, setForm] = useState(KOSONG)
  const [errors, setErrors] = useState({}) // { email: ['...'], ... }
  const [umum, setUmum] = useState('')     // error non-field (mis. 429, API mati)
  const [sukses, setSukses] = useState(false)
  const [mengirim, setMengirim] = useState(false)

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function kirim(e) {
    e.preventDefault()
    setErrors({})
    setUmum('')
    setSukses(false)
    setMengirim(true)
    try {
      await api('/api/pesan/', { method: 'POST', body: form })
      setForm(KOSONG)
      setSukses(true)
    } catch (err) {
      if (err.status === 400 && err.data) setErrors(err.data)
      else if (err.status === 429) setUmum('Terlalu banyak pesan. Coba lagi nanti.')
      else setUmum(err.message)
    } finally {
      setMengirim(false)
    }
  }

  const field = (name, label, textarea) => {
    const Tag = textarea ? 'textarea' : 'input'
    return (
      <label key={name}>
        {label}
        <Tag name={name} value={form[name]} onChange={ubah} rows={textarea ? 5 : undefined}
             type={name === 'email' ? 'email' : undefined} />
        {errors[name]?.map((m) => <span key={m} className="galat-field">{m}</span>)}
      </label>
    )
  }

  return (
    <section>
      <h1>Kontak</h1>
      {profil.loading && <Memuat />}
      {profil.error && <Galat error={profil.error} />}
      {profil.data && (
        <ul>
          <li>Alamat: {profil.data.alamat}</li>
          {profil.data.telepon && <li>Telepon: {profil.data.telepon}</li>}
          {profil.data.email && <li>Email: {profil.data.email}</li>}
          {profil.data.jam_layanan && <li>Jam layanan: {profil.data.jam_layanan}</li>}
        </ul>
      )}

      <h2>Kirim pesan</h2>
      <form onSubmit={kirim} className="form" noValidate>
        {field('nama', 'Nama')}
        {field('email', 'Email')}
        {field('subjek', 'Subjek')}
        {field('pesan', 'Pesan', true)}
        {umum && <p className="status galat" role="alert">{umum}</p>}
        {sukses && <p className="status" role="status">Pesan terkirim. Terima kasih!</p>}
        <button type="submit" disabled={mengirim}>{mengirim ? 'Mengirim…' : 'Kirim'}</button>
      </form>
    </section>
  )
}
