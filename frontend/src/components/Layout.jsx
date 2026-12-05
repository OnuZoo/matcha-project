import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { SITE } from '../config'
import { useFetch } from '../hooks/useFetch'

const MENU = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/profil', label: 'Profil' },
  { to: '/layanan', label: 'Layanan' },
  { to: '/berita', label: 'Berita' },
  { to: '/agenda', label: 'Agenda' },
  { to: '/kontak', label: 'Kontak' },
]

export default function Layout() {
  const [terbuka, setTerbuka] = useState(false)
  const tutup = () => setTerbuka(false)
  const profil = useFetch('/api/profil/')
  const tautan = useFetch('/api/tautan/')

  return (
    <>
      <header className="header">
        <div className="container header-isi">
          <Link to="/" className="brand" onClick={tutup}>
            {/* TODO: logo Muhammadiyah (Wikimedia, tanpa diubah) */}
            {SITE.singkat}
          </Link>
          <button
            type="button"
            className="menu-tombol"
            aria-expanded={terbuka}
            aria-controls="menu-utama"
            onClick={() => setTerbuka((t) => !t)}
          >
            Menu
          </button>
          <nav id="menu-utama" className={terbuka ? 'menu terbuka' : 'menu'}>
            {MENU.map((m) => (
              <NavLink key={m.to} to={m.to} end={m.end} onClick={tutup}>
                {m.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">
          <p>
            <strong>{SITE.nama}</strong>
            <br />
            {profil.data && (
              <>
                {profil.data.alamat}
                {profil.data.email && <><br />Email: {profil.data.email}</>}
                {profil.data.telepon && <><br />Telepon: {profil.data.telepon}</>}
              </>
            )}
          </p>
          {tautan.data?.length > 0 && (
            <ul className="tautan-terkait">
              {tautan.data.map((t) => (
                <li key={t.id}>
                  <a href={t.url} target="_blank" rel="noreferrer">{t.nama}</a>
                </li>
              ))}
            </ul>
          )}
          <p className="kecil">
            Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework, bukan
            website resmi {SITE.nama}.
          </p>
          <p className="kecil">
            Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia Commons,
            lisensi CC BY-SA 4.0.
          </p>
        </div>
      </footer>
    </>
  )
}
