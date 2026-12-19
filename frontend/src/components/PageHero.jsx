import { Link } from 'react-router-dom'
import { Ikon } from './Icons'
import './PageHero.css'

/** Kepala halaman dalam: remah roti, judul (boleh <em>), deskripsi. */
export default function PageHero({ judul, deskripsi, remah = [], children }) {
  return (
    <header className="page-hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container">
        <nav className="remah" aria-label="Remah roti">
          <Link to="/">Beranda</Link>
          {remah.map((r) => (
            <span key={r.label} style={{ display: 'contents' }}>
              <Ikon nama="panah" ukuran={12} />
              {r.to ? <Link to={r.to}>{r.label}</Link> : <span>{r.label}</span>}
            </span>
          ))}
        </nav>
        <h1>{judul}</h1>
        {deskripsi && <p>{deskripsi}</p>}
        {children}
      </div>
    </header>
  )
}
