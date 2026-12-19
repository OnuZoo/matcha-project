import { Link } from 'react-router-dom'
import { contoh } from '../lib/gambar'
import { tanggal } from '../lib/format'
import Gambar from './Gambar'
import { Ikon } from './Icons'
import './Kartu.css'

const IKON_LAYANAN = ['buku', 'topi', 'bohlam', 'piala']

export function KartuBerita({ b, i = 0, besar = false }) {
  return (
    <article className={besar ? 'kartu-berita besar' : 'kartu-berita'}>
      <div className="foto">
        <Gambar src={b.gambar_sampul} cadangan={contoh('berita', i)} />
        <span className="tgl-chip">{tanggal(b.tanggal_terbit)}</span>
      </div>
      <div className="isi">
        <h3><Link to={`/berita/${b.slug}`}>{b.judul}</Link></h3>
        <p>{b.ringkasan}</p>
        <span className="baca">Baca selengkapnya <Ikon nama="panah" ukuran={14} className="panah" /></span>
      </div>
    </article>
  )
}

export function KartuLayanan({ l, i = 0, unggulan = false }) {
  return (
    <article className={unggulan ? 'kartu-layanan unggulan' : 'kartu-layanan'}>
      {unggulan && <span className="tag-unggulan">UNGGULAN</span>}
      <div className="foto">
        <Gambar src={l.gambar} cadangan={contoh('layanan', i)} />
      </div>
      <div className="isi">
        <span className="ikon-kotak"><Ikon nama={IKON_LAYANAN[i % IKON_LAYANAN.length]} ukuran={20} /></span>
        <h3><Link to={`/layanan/${l.slug}`}>{l.nama}</Link></h3>
        <p>{l.ringkasan}</p>
        <Link to={`/layanan/${l.slug}`} className={unggulan ? 'tombol tombol-kuning' : 'tombol tombol-garis-gelap'}>
          Lihat Layanan <Ikon nama="panah" ukuran={16} className="panah" />
        </Link>
      </div>
    </article>
  )
}
