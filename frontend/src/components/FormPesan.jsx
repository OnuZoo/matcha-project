import { useState } from 'react'
import { api } from '../lib/api'
import { Ikon } from './Icons'
import './FormPesan.css'

const KOSONG = { nama: '', email: '', subjek: '', pesan: '' }

/** Form kirim pesan ke POST /api/pesan/ (dipakai di Beranda dan halaman Kontak). */
export default function FormPesan() {
  const [form, setForm] = useState(KOSONG)
  const [errors, setErrors] = useState({}) // { email: ['...'], ... }
  const [umum, setUmum] = useState('') // error non-field (mis. 429, API mati)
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

  const field = (name, label, { textarea, placeholder } = {}) => {
    const Tag = textarea ? 'textarea' : 'input'
    return (
      <label key={name}>
        {label}
        <Tag
          name={name}
          value={form[name]}
          onChange={ubah}
          rows={textarea ? 5 : undefined}
          type={name === 'email' ? 'email' : undefined}
          placeholder={placeholder}
        />
        {errors[name]?.map((m) => (
          <span key={m} className="galat-field">{m}</span>
        ))}
      </label>
    )
  }

  return (
    <form onSubmit={kirim} className="form" noValidate>
      <div className="form-dua">
        {field('nama', 'Nama', { placeholder: 'Nama lengkap' })}
        {field('email', 'Email', { placeholder: 'nama@email.com' })}
      </div>
      {field('subjek', 'Subjek', { placeholder: 'Keperluan Anda' })}
      {field('pesan', 'Pesan', { textarea: true, placeholder: 'Tulis pesan Anda (minimal 20 karakter)' })}
      {umum && <p className="status galat" role="alert">{umum}</p>}
      {sukses && <p className="status ok" role="status"><Ikon nama="centang" ukuran={18} /> Pesan terkirim. Terima kasih!</p>}
      <button type="submit" className="tombol-kuning tombol-lg tombol-blok" disabled={mengirim}>
        {mengirim ? 'Mengirim…' : <>Kirim Pesan <Ikon nama="kirim" ukuran={18} /></>}
      </button>
    </form>
  )
}
