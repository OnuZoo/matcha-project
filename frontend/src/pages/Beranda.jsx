import { Link } from "react-router-dom";
import Counter from "../components/Counter";
import FormPesan from "../components/FormPesan";
import Gambar from "../components/Gambar";
import { Ikon } from "../components/Icons";
import "../components/InfoKartu.css";
import { KartuBerita, KartuLayanan } from "../components/Kartu";
import Reveal from "../components/Reveal";
import { Galat, Rangka } from "../components/Status";
import { GAMBAR, SITE } from "../config";
import { useFetch } from "../hooks/useFetch";
import { useTitle } from "../hooks/useTitle";
import { contoh } from "../lib/gambar";
import {
  hariBulan,
  jam,
  pecahMisi,
  selisihHari,
  tanggal,
  tanggalJam,
} from "../lib/format";
import "./Beranda.css";

const IKON_FITUR = ["hati", "buku", "laptop", "piala"];
const IKON_PILAR = ["hati", "buku", "laptop"];
const MANFAAT = [
  { ikon: "buku", teks: "Informasi sekolah dan program" },
  { ikon: "tim", teks: "Kunjungan, kerja sama, dan kegiatan" },
  { ikon: "tameng", teks: "Pesan diterima langsung oleh pengurus" },
];

function Judul({ eyebrow, children, deskripsi, tautan }) {
  return (
    <Reveal className="sect-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{children}</h2>
      </div>
      {deskripsi && <p>{deskripsi}</p>}
      {tautan}
    </Reveal>
  );
}

export default function Beranda() {
  useTitle(
    "",
    "Beranda SMP Muhammadiyah 3 Sukolilo: program, berita, dan agenda terbaru.",
  );
  const profil = useFetch("/api/profil/");
  const layanan = useFetch("/api/layanan/");
  const berita = useFetch("/api/berita/");
  const agenda = useFetch("/api/agenda/?waktu=akan-datang");

  const p = profil.data;
  const tahun = new Date().getFullYear() - SITE.berdiri;
  const fitur = (p?.misi ?? []).slice(0, 4).map(pecahMisi);
  const berikut = agenda.data?.[0];
  const daftarAgenda = agenda.data?.slice(0, 5) ?? [];
  const peta = p?.alamat
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.alamat)}`
    : null;

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-teks">
            <span className="chip-hero">
              <i /> {SITE.induk}
            </span>
            <h1>
              Generasi <em>berakhlak</em>, berilmu, dan <em>berteknologi</em>{" "}
              unggul.
            </h1>
            <p className="hero-sub">
              {p?.tagline ?? (profil.error ? "" : "Memuat profil sekolah…")}
            </p>
            <div className="hero-aksi">
              <Link to="/profil" className="tombol tombol-kuning tombol-lg">
                Kenali Sekolah Kami{" "}
                <Ikon nama="panah" ukuran={18} className="panah" />
              </Link>
              <Link to="/kontak" className="tombol tombol-garis tombol-lg">
                Hubungi Kami
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-foto">
              <Gambar
                src="/img/hero.jpeg"
                cadangan={GAMBAR.hero}
                alt="Kegiatan SMP Muhammadiyah 3 Sukolilo"
                loading="eager"
              />
            </div>
          </div>
        </div>
        {profil.error && (
          <div className="container">
            <Galat error={profil.error} />
          </div>
        )}
      </section>

      {p?.angka_penting?.length > 0 && (
        <div className="container stat-wrap">
          <Reveal
            className="stat-strip"
            variant="zoom"
            style={{ "--n": p.angka_penting.length }}
          >
            {p.angka_penting.map((a) => (
              <div className="stat" key={a.label}>
                <Counter nilai={a.nilai} />
                <span>{a.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      )}

      {/* ================= BERITA ================= */}
      <section className="sect">
        <div className="container">
          <Judul
            eyebrow="Kabar Terbaru"
            deskripsi="Kegiatan, prestasi, dan informasi terbaru dari keluarga besar sekolah."
          >
            Berita <em>terbaru</em> kami
          </Judul>
          {berita.loading && <Rangka jumlah={3} />}
          {berita.error && <Galat error={berita.error} />}
          {berita.data?.results.length === 0 && (
            <p className="kosong">Belum ada berita.</p>
          )}
          <div className="berita-grid">
            {berita.data?.results.slice(0, 5).map((b, i) => (
              <Reveal
                key={b.id}
                delay={i * 90}
                className={i === 0 ? "rev-penuh span2" : "rev-penuh"}
              >
                <KartuBerita b={b} i={i} besar={i === 0} />
              </Reveal>
            ))}
          </div>
          <Reveal className="sect-aksi">
            <Link to="/berita" className="tombol tombol-garis-gelap">
              Lihat Semua Berita{" "}
              <Ikon nama="panah" ukuran={16} className="panah" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ================= LAYANAN ================= */}
      <section className="sect sect-tint">
        <div className="container">
          <Judul
            eyebrow="Layanan & Program"
            deskripsi="Pembelajaran, pembinaan karakter, dan pengembangan bakat dalam satu ekosistem sekolah."
          >
            Layanan dan program yang dirancang untuk <em>hasil</em>
          </Judul>
          {layanan.loading && <Rangka jumlah={4} tinggi="22rem" />}
          {layanan.error && <Galat error={layanan.error} />}
          <div className="layanan-grid">
            {layanan.data?.slice(0, 4).map((l, i) => (
              <Reveal key={l.id} delay={i * 90} className="rev-penuh">
                <KartuLayanan l={l} i={i} unggulan={i === 0} />
              </Reveal>
            ))}
          </div>
          <Reveal className="sect-aksi">
            <Link to="/layanan" className="tombol tombol-garis-gelap">
              Semua Layanan <Ikon nama="panah" ukuran={16} className="panah" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ================= MENGAPA KAMI ================= */}
      {fitur.length > 0 && (
        <section className="sect sect-gelap">
          <div className="container why-grid">
            <Reveal variant="kiri" className="why-foto">
              <div className="utama">
                <Gambar
                  src="/img/kelas-1.jpg"
                  cadangan={GAMBAR.kelas}
                  alt="Suasana belajar di SMP Muhammadiyah 3 Sukolilo"
                />
              </div>
              <div className="kedua">
                <Gambar
                  src="/img/kelas-2.jpg"
                  cadangan={contoh("berita", 1)}
                  alt="Kegiatan rapat SMP Muhammadiyah 3 Sukolilo"
                />
              </div>
              <div className="badge-tahun">
                <strong>{tahun}</strong>
                <span>tahun mengabdi</span>
              </div>
            </Reveal>
            <Reveal variant="kanan" className="why-teks">
              <span className="eyebrow">Mengapa Kami</span>
              <h2>
                Sistem yang dirancang agar <em>generasi unggul</em> tumbuh
              </h2>
              <p>
                Pembinaan akhlak, pembelajaran aktif, dan penguasaan teknologi
                berjalan bersama dalam setiap kegiatan sekolah.
              </p>
              <div className="fitur-grid">
                {fitur.map((f, i) => (
                  <div className="fitur" key={f.judul}>
                    <span className="ikon-kotak">
                      <Ikon
                        nama={IKON_FITUR[i % IKON_FITUR.length]}
                        ukuran={20}
                      />
                    </span>
                    <h3>{f.judul}</h3>
                    <p>{f.uraian}</p>
                  </div>
                ))}
              </div>
              <p style={{ marginTop: "1.5rem", marginBottom: 0 }}>
                <Link
                  to="/profil"
                  className="tautan-lihat"
                  style={{ color: "var(--yellow-400)" }}
                >
                  Lihat visi dan misi lengkap{" "}
                  <Ikon nama="panah" ukuran={16} className="panah" />
                </Link>
              </p>
            </Reveal>
          </div>
        </section>
      )}

      {/* ================= AGENDA ================= */}
      <section className="sect sect-tint">
        <div className="container">
          <Judul
            eyebrow="Agenda"
            deskripsi="Jadwal kegiatan sekolah yang akan datang. Tanggal bisa berubah sewaktu-waktu."
          >
            Agenda <em>mendatang</em>
          </Judul>
          {agenda.loading && <Rangka jumlah={1} tinggi="14rem" />}
          {agenda.error && <Galat error={agenda.error} />}
          {agenda.data?.length === 0 && (
            <p className="kosong">Belum ada agenda mendatang.</p>
          )}
          {daftarAgenda.length > 0 && (
            <Reveal
              className="agenda-tabel"
              role="table"
              aria-label="Agenda mendatang"
            >
              <div className="agenda-baris kepala" role="row">
                <span>Kegiatan</span>
                <span>Tanggal</span>
                <span>Pukul</span>
                <span>Tempat</span>
                <span>Status</span>
                <span />
              </div>
              {daftarAgenda.map((a) => {
                const segera = selisihHari(a.waktu_mulai) <= 7;
                return (
                  <div className="agenda-baris" role="row" key={a.id}>
                    <div className="nama">
                      {a.nama}
                      {a.keterangan && <small>{a.keterangan}</small>}
                    </div>
                    <span>
                      <span className="label-hp">Tanggal:</span>
                      {tanggal(a.waktu_mulai)}
                    </span>
                    <span>
                      <span className="label-hp">Pukul:</span>
                      {jam(a.waktu_mulai)}
                    </span>
                    <span>
                      <span className="label-hp">Tempat:</span>
                      {a.tempat}
                    </span>
                    <span
                      className={
                        segera ? "badge-status segera" : "badge-status"
                      }
                    >
                      {segera ? "Segera" : "Terjadwal"}
                    </span>
                    <Link to="/agenda" className="tombol tombol-hijau">
                      Detail
                    </Link>
                  </div>
                );
              })}
            </Reveal>
          )}
          <Reveal className="sect-aksi">
            <Link to="/agenda" className="tombol tombol-garis-gelap">
              Semua Agenda <Ikon nama="panah" ukuran={16} className="panah" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ================= VISI ================= */}
      {p?.visi && (
        <section className="sect sect-gelap">
          <div className="container visi-grid">
            <Reveal variant="kiri">
              <span className="eyebrow">Visi Kami</span>
              <h2>
                Menuju sekolah <em>Islami modern</em> yang bermutu
              </h2>
              <blockquote className="visi-kutipan">{p.visi}</blockquote>
              <div className="pilar-list">
                {SITE.pilar.map((x, i) => (
                  <span className="pilar" key={x}>
                    <span className="ikon-kotak">
                      <Ikon
                        nama={IKON_PILAR[i % IKON_PILAR.length]}
                        ukuran={18}
                      />
                    </span>
                    {x}
                  </span>
                ))}
              </div>
              <Link to="/profil" className="tombol tombol-kuning tombol-lg">
                Baca Profil Lengkap{" "}
                <Ikon nama="panah" ukuran={18} className="panah" />
              </Link>
            </Reveal>
            <Reveal variant="kanan" className="visi-visual">
              <div className="bingkai">
                <Gambar
                  src="/img/visi.jpg"
                  cadangan={contoh("berita", 1)}
                  alt="Kegiatan siswa SMP Muhammadiyah 3 Sukolilo"
                />
              </div>
              {p.angka_penting?.[0] && (
                <div className="chip-statis a">
                  <b>{p.angka_penting[0].nilai}</b>
                  <span>{p.angka_penting[0].label}</span>
                </div>
              )}
              {p.angka_penting?.[1] && (
                <div className="chip-statis c">
                  <b>{p.angka_penting[1].nilai}</b>
                  <span>{p.angka_penting[1].label}</span>
                </div>
              )}
              {p.angka_penting?.[2] && (
                <div className="chip-statis b">
                  <b>{p.angka_penting[2].nilai}</b>
                  <span>{p.angka_penting[2].label}</span>
                </div>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* ================= BANNER ================= */}
      <div className="container banner-wrap">
        <Reveal className="banner" variant="zoom">
          {berikut ? (
            <>
              <div className="tile-tanggal">
                <strong>{hariBulan(berikut.waktu_mulai).hari}</strong>
                <span>{hariBulan(berikut.waktu_mulai).bulan}</span>
              </div>
              <div className="banner-teks">
                <h2>{berikut.nama}</h2>
                <p>
                  {tanggalJam(berikut.waktu_mulai)} · {berikut.tempat}
                </p>
              </div>
              <Link to="/agenda" className="tombol tombol-hijau tombol-lg">
                Lihat Agenda <Ikon nama="panah" ukuran={18} className="panah" />
              </Link>
            </>
          ) : (
            <>
              <div className="tile-tanggal">
                <Ikon nama="chat" ukuran={32} />
              </div>
              <div className="banner-teks">
                <h2>Ada pertanyaan seputar sekolah kami?</h2>
                <p>Kirim pesan dan pengurus akan membacanya.</p>
              </div>
              <Link to="/kontak" className="tombol tombol-hijau tombol-lg">
                Hubungi Kami <Ikon nama="panah" ukuran={18} className="panah" />
              </Link>
            </>
          )}
        </Reveal>
      </div>

      {/* ================= LOKASI ================= */}
      <section className="sect">
        <div className="container">
          <Judul
            eyebrow="Lokasi"
            deskripsi="Kunjungi sekolah kami dan lihat langsung suasana belajarnya."
          >
            Kunjungi <em>sekolah kami</em>
          </Judul>
          {p && (
            <div className="lokasi-grid">
              <Reveal variant="kiri" className="peta">
                <img src={GAMBAR.peta} alt="" loading="lazy" />
                <span className="pin">
                  <Ikon
                    nama="pin"
                    ukuran={52}
                    tebal={2.2}
                    style={{ fill: "var(--yellow-500)" }}
                  />
                </span>
                <div className="peta-info">
                  <div>
                    <strong>{SITE.nama}</strong>
                    <span>{p.alamat}</span>
                  </div>
                  {peta && (
                    <a
                      className="tombol tombol-hijau"
                      href={peta}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Petunjuk Arah{" "}
                      <Ikon nama="panah" ukuran={14} className="panah" />
                    </a>
                  )}
                </div>
              </Reveal>
              <div className="info-kolom">
                {p.email && (
                  <Reveal delay={80} variant="kanan">
                    <div className="info-kartu">
                      <span className="ikon-kotak">
                        <Ikon nama="surel" />
                      </span>
                      <div>
                        <small>Email</small>
                        <a href={`mailto:${p.email}`}>{p.email}</a>
                      </div>
                    </div>
                  </Reveal>
                )}
                {p.telepon && (
                  <Reveal delay={160} variant="kanan">
                    <div className="info-kartu">
                      <span className="ikon-kotak">
                        <Ikon nama="telp" />
                      </span>
                      <div>
                        <small>Telepon</small>
                        <span>{p.telepon}</span>
                      </div>
                    </div>
                  </Reveal>
                )}
                {p.jam_layanan && (
                  <Reveal delay={240} variant="kanan">
                    <div className="info-kartu">
                      <span className="ikon-kotak">
                        <Ikon nama="jam" />
                      </span>
                      <div>
                        <small>Jam layanan</small>
                        <span>{p.jam_layanan}</span>
                      </div>
                    </div>
                  </Reveal>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================= KONTAK ================= */}
      <section className="sect sect-gelap">
        <div className="container kontak-grid">
          <Reveal variant="kiri" className="kontak-teks">
            <span className="eyebrow">Hubungi Kami</span>
            <h2>
              Punya pertanyaan? <em>Kirim pesan</em> kepada kami
            </h2>
            <p>
              Isi formulir di samping untuk bertanya tentang sekolah, program,
              atau kegiatan. Pesan Anda akan diterima oleh pengurus.
            </p>
            <ul className="manfaat">
              {MANFAAT.map((m) => (
                <li key={m.teks}>
                  <span className="ikon-kotak">
                    <Ikon nama={m.ikon} ukuran={18} />
                  </span>
                  {m.teks}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal variant="kanan" className="kartu-form">
            <h3>Kirim pesan</h3>
            <p>Isi data berikut, kami akan membaca pesan Anda.</p>
            <FormPesan />
          </Reveal>
        </div>
      </section>
    </>
  );
}
