import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { SITE } from '../config'
import { useFetch } from '../hooks/useFetch'
import { potong } from '../lib/format'
import { Ikon, Logo } from './Icons'
import './Layout.css'

const MENU = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/profil', label: 'Profil' },
  { to: '/layanan', label: 'Layanan' },
  { to: '/berita', label: 'Berita' },
  { to: '/agenda', label: 'Agenda' },
  { to: '/kontak', label: 'Kontak' },
]

function Brand({ onClick }) {
  return (
    <Link to="/" className="brand" onClick={onClick} aria-label={`${SITE.nama} - Beranda`}>
      <span className="logo"><Logo /></span>
      <span className="brand-teks">
        <span className="brand-nama">{SITE.singkat}</span>
        <span className="brand-sub">{SITE.induk}</span>
      </span>
    </Link>
  )
}

export default function Layout() {
  const [terbuka, setTerbuka] = useState(false)
  const [terscroll, setTerscroll] = useState(false)
  const [atas, setAtas] = useState(false)
  const { pathname } = useLocation()
  const tutup = () => setTerbuka(false)
  const profil = useFetch('/api/profil/')
  const tautan = useFetch('/api/tautan/')
  const agenda = useFetch('/api/agenda/?waktu=akan-datang')

  // Halaman baru mulai dari atas.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  // Bayangan header dan tombol "ke atas".
  useEffect(() => {
    const cek = () => {
      setTerscroll(window.scrollY > 8)
      setAtas(window.scrollY > 600)
    }
    cek()
    window.addEventListener('scroll', cek, { passive: true })
    return () => window.removeEventListener('scroll', cek)
  }, [])

  const p = profil.data
  // Tautan Instagram tampil sebagai ikon, sisanya sebagai daftar teks.
  const adaIg = (t) => /instagram\.com/i.test(t.url)
  const instagram = tautan.data?.find(adaIg)
  const tautanLain = tautan.data?.filter((t) => !adaIg(t)) ?? []
  const berikut = agenda.data?.[0]

  return (
    <>
      <div className="topbar">
        <div className="container topbar-isi">
          <div className="topbar-info">
            <span className="tag-kuning">{berikut ? 'AGENDA' : 'INFO'}</span>
            <span>{berikut ? `Berikutnya: ${berikut.nama}` : p?.tagline ? potong(p.tagline, 90) : SITE.nama}</span>
          </div>
          <div className="topbar-kanan">
            {p?.email && (
              <a href={`mailto:${p.email}`}><Ikon nama="surel" ukuran={13} /> {p.email}</a>
            )}
            <Link to="/masuk"><Ikon nama="kunci" ukuran={13} /> Masuk pengurus</Link>
          </div>
        </div>
      </div>

      <header className={terscroll ? 'header terscroll' : 'header'}>
        <div className="container header-isi">
          <Brand onClick={tutup} />
          <nav id="menu-utama" className={terbuka ? 'menu terbuka' : 'menu'} aria-label="Menu utama">
            {MENU.map((m) => (
              <NavLink key={m.to} to={m.to} end={m.end} onClick={tutup}>
                {m.label}
              </NavLink>
            ))}
            <Link to="/kontak" className="tombol tombol-kuning menu-cta" onClick={tutup}>
              Hubungi Kami
            </Link>
          </nav>
          <div className="header-kanan">
            {p?.telepon && (
              <div className="header-telp">
                <small>Telepon</small>
                <strong>{p.telepon}</strong>
              </div>
            )}
            <Link to="/kontak" className="tombol tombol-kuning">
              Hubungi Kami
            </Link>
            <button
              type="button"
              className="menu-tombol"
              aria-expanded={terbuka}
              aria-controls="menu-utama"
              aria-label={terbuka ? 'Tutup menu' : 'Buka menu'}
              onClick={() => setTerbuka((t) => !t)}
            >
              <span className="hamburger"><i /><i /><i /></span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* key = pathname: animasi masuk diulang tiap pindah halaman */}
        <div key={pathname} className="halaman">
          <Outlet />
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Brand />
              <p className="footer-tentang">{p?.tentang ? potong(p.tentang, 180) : SITE.nama}</p>
              {instagram && (
                <div className="sosial">
                  <a href={instagram.url} target="_blank" rel="noreferrer" aria-label="Instagram sekolah" title="Buka Instagram">
                    <Ikon nama="instagram" ukuran={20} />
                  </a>
                </div>
              )}
            </div>
            <div>
              <h4>Jelajahi</h4>
              <ul>
                {MENU.map((m) => (
                  <li key={m.to}><Link to={m.to}>{m.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Tautan</h4>
              <ul>
                <li><Link to="/masuk">Masuk pengurus</Link></li>
                {tautanLain.map((t) => (
                  <li key={t.id}>
                    <a href={t.url} target="_blank" rel="noreferrer">{t.nama}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Kontak</h4>
              <ul className="footer-kontak">
                {p?.alamat && <li><Ikon nama="pin" ukuran={16} /><span>{p.alamat}</span></li>}
                {p?.email && <li><Ikon nama="surel" ukuran={16} /><a href={`mailto:${p.email}`}>{p.email}</a></li>}
                {p?.telepon && <li><Ikon nama="telp" ukuran={16} /><span>{p.telepon}</span></li>}
                {p?.jam_layanan && <li><Ikon nama="jam" ukuran={16} /><span>{p.jam_layanan}</span></li>}
              </ul>
            </div>
          </div>
          <div className="footer-bawah">
            <p>© {new Date().getFullYear()} {SITE.nama}</p>
            <p>
              Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework, bukan
              website resmi {SITE.nama}.
            </p>
            {/* TODO: bila logo Muhammadiyah dipasang, tambahkan kredit:
                "Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia
                Commons, lisensi CC BY-SA 4.0." */}
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={atas ? 'ke-atas tampil' : 'ke-atas'}
        aria-label="Kembali ke atas"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <Ikon nama="atas" ukuran={20} tebal={2.6} />
      </button>
    </>
  )
}
