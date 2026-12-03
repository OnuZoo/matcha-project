import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../lib/api'
import { setToken } from '../lib/auth'
import { useTitle } from '../hooks/useTitle'

export default function Masuk() {
  useTitle('Masuk')
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [pesan, setPesan] = useState('')
  const [mengirim, setMengirim] = useState(false)

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function kirim(e) {
    e.preventDefault()
    setPesan('')
    setMengirim(true)
    try {
      const data = await api('/api/auth/token/', { method: 'POST', body: form })
      setToken(data.access)
      // TODO: simpan data.refresh dan perbarui token via /api/auth/token/refresh/
      navigate('/kelola')
    } catch (err) {
      setPesan(
        err.status === 401
          ? 'Nama pengguna atau kata sandi salah.'
          : err.status === 0
            ? 'API tidak dapat dihubungi.'
            : err.message,
      )
    } finally {
      setMengirim(false)
    }
  }

  return (
    <section>
      <h1>Masuk pengurus</h1>
      <form onSubmit={kirim} className="form">
        <label>
          Nama pengguna
          <input name="username" value={form.username} onChange={ubah} autoComplete="username" required />
        </label>
        <label>
          Kata sandi
          <input name="password" type="password" value={form.password} onChange={ubah} autoComplete="current-password" required />
        </label>
        {pesan && <p className="status galat" role="alert">{pesan}</p>}
        <button type="submit" disabled={mengirim}>{mengirim ? 'Memproses…' : 'Masuk'}</button>
      </form>
    </section>
  )
}
