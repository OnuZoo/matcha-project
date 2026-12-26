import { useMemo, useState } from "react";
import Gambar from "../components/Gambar";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { Galat, Memuat } from "../components/Status";
import { API_BASE, GAMBAR, SAMBUTAN } from "../config";
import { useFetch } from "../hooks/useFetch";
import { useTitle } from "../hooks/useTitle";
import { contoh } from "../lib/gambar";
import { pecahMisi } from "../lib/format";
import { urlMedia } from "../lib/media";
import "./Profil.css";

const BATAS_AWAL_SEMUA = 9;

const KATEGORI_FILTER = [
  { key: "semua", label: "Semua" },
  { key: "pembelajaran", label: "Pembelajaran" },
  { key: "lab_perpus", label: "Lab & Perpustakaan" },
  { key: "administrasi", label: "Administrasi & Penunjang" },
  { key: "sanitasi", label: "Sanitasi" },
];

function formatAngka(val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return String(val);
  return Number.isInteger(num)
    ? String(num)
    : num.toLocaleString("id-ID", { maximumFractionDigits: 2 });
}

function normalisasiPathMedia(nilai, cadangan = "") {
  if (!nilai) return cadangan;
  const raw = String(nilai).trim();
  if (!raw) return cadangan;

  if (/^https?:\/\//i.test(raw)) return raw;

  const normalized = raw.startsWith("/")
    ? raw
    : raw.startsWith("media/")
      ? `/${raw}`
      : `/media/${raw}`;

  const hasil = urlMedia(normalized, cadangan);
  if (hasil) return hasil;

  const base = String(API_BASE ?? "").replace(/\/+$/, "");
  return base ? `${base}${normalized}` : normalized;
}

function denganCacheBust(url, penanda) {
  if (!url || !penanda) return url;
  if (/^(data:|blob:)/i.test(url)) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}v=${encodeURIComponent(String(penanda))}`;
}

export default function Profil() {
  useTitle(
    "Profil",
    "Sejarah, visi, misi, dan pimpinan SMP Muhammadiyah 3 Sukolilo.",
  );
  const profil = useFetch("/api/profil/");
  const pengurus = useFetch("/api/pengurus/");
  const guru = useFetch("/api/guru/");
  const prasarana = useFetch("/api/prasarana/");

  const [kategoriAktif, setKategoriAktif] = useState("semua");
  const [modeTampilan, setModeTampilan] = useState("kartu");
  const [tampilkanSemua, setTampilkanSemua] = useState(false);

  const p = profil.data;
  const daftarPengurus = Array.isArray(pengurus.data)
    ? pengurus.data
    : (pengurus.data?.results ?? []);
  const kepala =
    daftarPengurus.find(
      (x) =>
        /kepala sekolah/i.test(x.jabatan) && !/wakil|waka/i.test(x.jabatan),
    ) ?? daftarPengurus[0];

  const daftarGuru = Array.isArray(guru.data)
    ? guru.data
    : (guru.data?.results ?? []);
  const jumlahGty = daftarGuru.filter((g) =>
    /gty|pty/i.test(g.status_kepegawaian),
  ).length;
  const jumlahHonor = daftarGuru.filter((g) =>
    /honor/i.test(g.status_kepegawaian),
  ).length;

  const daftarPrasarana = Array.isArray(prasarana.data)
    ? prasarana.data
    : (prasarana.data?.results ?? []);

  const daftarMisi = useMemo(() => {
    if (Array.isArray(p?.misi)) return p.misi;
    if (typeof p?.misi === "string") {
      return p.misi
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);
    }
    return [];
  }, [p?.misi]);

  const jamBaris = useMemo(() => {
    if (!p?.jam_layanan) return [];
    return p.jam_layanan
      .split(
        /\s*\|\s*|\r?\n|(?<!(?:–|-|s\.?d\.?|s\/d)\s*)(?=\b(?:Senin|Selasa|Rabu|Kamis|Jumat|Sabtu|Minggu)\s*:)/i,
      )
      .map((s) => s.trim())
      .filter(Boolean);
  }, [p?.jam_layanan]);

  const ringkasanPrasarana = useMemo(() => {
    let totalLuas = 0;
    let terukur = 0;
    const perKategori = {};

    for (const item of daftarPrasarana) {
      const kat = item.kategori || "lainnya";
      perKategori[kat] = (perKategori[kat] || 0) + 1;

      const panjang = Number(item.panjang_m);
      const lebar = Number(item.lebar_m);
      if (panjang > 0 && lebar > 0) {
        totalLuas += panjang * lebar;
        terukur += 1;
      }
    }

    return {
      total: daftarPrasarana.length,
      terukur,
      totalLuas,
      perKategori,
    };
  }, [daftarPrasarana]);

  const prasaranaTersaring = useMemo(() => {
    if (kategoriAktif === "semua") return daftarPrasarana;
    return daftarPrasarana.filter((item) => item.kategori === kategoriAktif);
  }, [daftarPrasarana, kategoriAktif]);

  const pakaiBatasAwal = kategoriAktif === "semua" && !tampilkanSemua;
  const prasaranaDitampilkan = pakaiBatasAwal
    ? prasaranaTersaring.slice(0, BATAS_AWAL_SEMUA)
    : prasaranaTersaring;
  const sisaPrasarana = Math.max(
    0,
    prasaranaTersaring.length - prasaranaDitampilkan.length,
  );

  const rawFotoKepala = kepala?.foto || kepala?.gambar || "";
  const srcFotoKepala = denganCacheBust(
    normalisasiPathMedia(rawFotoKepala, GAMBAR.kepala ?? contoh("orang", 0)),
    kepala?.diperbarui_pada ?? kepala?.updated_at ?? kepala?.id,
  );

  const cadanganUtama = GAMBAR.kelas ?? GAMBAR.hero ?? "";
  const rawGambarUtama = p?.gambar_utama ?? p?.gambar ?? p?.foto_utama ?? "";
  const srcGambarUtama = denganCacheBust(
    normalisasiPathMedia(rawGambarUtama, cadanganUtama),
    p?.diperbarui_pada ?? p?.updated_at ?? p?.id ?? rawGambarUtama,
  );

  return (
    <>
      <PageHero
        remah={[{ label: "Profil" }]}
        judul={
          <>
            Profil <em>sekolah</em>
          </>
        }
        deskripsi={
          p?.tentang ? undefined : "Mengenal sejarah, visi, dan misi kami."
        }
      />

      <section className="sambutan">
        <div className="container sambutan-grid">
          <Reveal variant="kiri" className="sambutan-foto">
            <div className="bingkai">
              <div className="potret">
                <Gambar
                  key={srcFotoKepala}
                  src={srcFotoKepala}
                  cadangan={contoh("orang", 0)}
                  alt={kepala ? `Foto ${kepala.nama}` : "Kepala sekolah"}
                  loading="eager"
                />
              </div>
            </div>
          </Reveal>
          <Reveal variant="kanan" className="sambutan-teks">
            <span className="eyebrow">Sambutan</span>
            <h2>
              Sambutan <em>Kepala Sekolah</em>
            </h2>
            <div className="sambutan-isi">
              {SAMBUTAN.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
            <div className="tanda-tangan">
              <strong>{kepala?.nama ?? "Kepala Sekolah"}</strong>
              <span>{kepala?.jabatan ?? "Kepala Sekolah"}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container page-body">
        {profil.loading && <Memuat />}
        {profil.error && <Galat error={profil.error} />}
        {p && (
          <div className="profil-grid">
            <div>
              {p.tentang && (
                <Reveal>
                  <h2 className="sub-judul">Tentang</h2>
                  <p className="teks prosa">{p.tentang}</p>
                </Reveal>
              )}
              {p.sejarah && (
                <Reveal>
                  <h2 className="sub-judul">Sejarah</h2>
                  <p className="teks prosa">{p.sejarah}</p>
                </Reveal>
              )}
              {daftarMisi.length > 0 && (
                <Reveal>
                  <h2 className="sub-judul">Misi</h2>
                  <ol className="misi-list">
                    {daftarMisi.map((m, i) => {
                      const x = pecahMisi(m);
                      return (
                        <li key={i}>
                          <strong>
                            {x.judul}
                            {x.dimensi && (
                              <span className="kecil"> · {x.dimensi}</span>
                            )}
                          </strong>
                          {x.uraian}
                        </li>
                      );
                    })}
                  </ol>
                </Reveal>
              )}
            </div>
            <aside>
              <Reveal variant="kanan">
                <div className="foto-profil">
                  <Gambar
                    key={srcGambarUtama}
                    src={srcGambarUtama}
                    cadangan={cadanganUtama}
                    alt={`Foto ${p.nama ?? "profil sekolah"}`}
                  />
                </div>
                {p.visi && (
                  <div className="kartu-visi">
                    <h3>Visi</h3>
                    <p>{p.visi}</p>
                  </div>
                )}
                {jamBaris.length > 0 && (
                  <div className="kartu-jam">
                    <h3>Jam Operasional</h3>
                    <div className="jam-baris">
                      {jamBaris.map((baris, i) => (
                        <p key={i}>{baris}</p>
                      ))}
                    </div>
                  </div>
                )}
              </Reveal>
            </aside>
          </div>
        )}

        <section
          className="guru-section"
          aria-label="Data Pendidik dan Tenaga Kependidikan"
        >
          <Reveal>
            <h2 className="sub-judul">Pendidik &amp; Tenaga Kependidikan</h2>
            {guru.loading && <Memuat />}
            {guru.error && <Galat error={guru.error} />}
            {!guru.loading && !guru.error && daftarGuru.length > 0 && (
              <>
                <p className="teks prosa">
                  Total {daftarGuru.length} PTK ({jumlahGty} GTY/PTY,{" "}
                  {jumlahHonor} Guru Honor Sekolah).
                </p>
                <div className="guru-tabel-wrap">
                  <table className="guru-tabel">
                    <thead>
                      <tr>
                        <th>No</th>
                        <th>Nama</th>
                        <th>Jenis</th>
                        <th>Status</th>
                        <th>Jenjang / Prodi</th>
                        <th>Sertifikasi</th>
                        <th>Tugas / Mapel</th>
                      </tr>
                    </thead>
                    <tbody>
                      {daftarGuru.map((g, idx) => (
                        <tr key={g.id}>
                          <td>{idx + 1}</td>
                          <td>
                            <strong>{g.nama}</strong>
                          </td>
                          <td>{g.jenis_ptk_label ?? g.jenis_ptk}</td>
                          <td>{g.status_kepegawaian}</td>
                          <td>{g.jenjang_prodi || "—"}</td>
                          <td>{g.sertifikasi || "—"}</td>
                          <td>
                            {[g.tugas_tambahan, g.mapel]
                              .filter(Boolean)
                              .join(" · ") || "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </Reveal>
        </section>

        <section
          className="prasarana-section"
          aria-label="Data Sarana dan Prasarana"
        >
          <Reveal>
            <div className="prasarana-header">
              <div>
                <h2 className="sub-judul">Sarana &amp; Prasarana</h2>
                <p className="teks prosa">
                  Rekap ruang kelas, laboratorium, administrasi, dan sanitasi
                  bersumber dari pendataan Dapodik.
                </p>
              </div>
              {!prasarana.loading &&
                !prasarana.error &&
                daftarPrasarana.length > 0 && (
                  <div
                    className="mode-toggle"
                    role="group"
                    aria-label="Mode tampilan prasarana"
                  >
                    <button
                      type="button"
                      className={modeTampilan === "kartu" ? "aktif" : ""}
                      onClick={() => setModeTampilan("kartu")}
                    >
                      Kartu
                    </button>
                    <button
                      type="button"
                      className={modeTampilan === "tabel" ? "aktif" : ""}
                      onClick={() => setModeTampilan("tabel")}
                    >
                      Tabel
                    </button>
                  </div>
                )}
            </div>

            {prasarana.loading && <Memuat />}
            {prasarana.error && <Galat error={prasarana.error} />}

            {!prasarana.loading &&
              !prasarana.error &&
              daftarPrasarana.length > 0 && (
                <>
                  <div className="prasarana-ringkasan">
                    <div className="ringkasan-kartu">
                      <span>Total Ruang</span>
                      <strong>{ringkasanPrasarana.total}</strong>
                      <small>Entri aktif</small>
                    </div>
                    <div className="ringkasan-kartu">
                      <span>Ukuran Terukur</span>
                      <strong>{ringkasanPrasarana.terukur}</strong>
                      <small>Dari {ringkasanPrasarana.total} prasarana</small>
                    </div>
                    <div className="ringkasan-kartu">
                      <span>Akumulasi Luas</span>
                      <strong>
                        {formatAngka(ringkasanPrasarana.totalLuas)} m²
                      </strong>
                      <small>Panjang × Lebar terdata</small>
                    </div>
                    <div className="ringkasan-kartu">
                      <span>Ruang Kelas</span>
                      <strong>
                        {ringkasanPrasarana.perKategori.pembelajaran ?? 0}
                      </strong>
                      <small>Pembelajaran utama</small>
                    </div>
                  </div>

                  <div
                    className="filter-pills"
                    role="tablist"
                    aria-label="Filter kategori prasarana"
                  >
                    {KATEGORI_FILTER.map((tab) => {
                      const count =
                        tab.key === "semua"
                          ? daftarPrasarana.length
                          : (ringkasanPrasarana.perKategori[tab.key] ?? 0);
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={kategoriAktif === tab.key}
                          className={`filter-pill ${kategoriAktif === tab.key ? "aktif" : ""}`}
                          onClick={() => {
                            setKategoriAktif(tab.key);
                            setTampilkanSemua(false);
                          }}
                        >
                          {tab.label} <span>{count}</span>
                        </button>
                      );
                    })}
                  </div>

                  {modeTampilan === "kartu" ? (
                    <div className="prasarana-grid">
                      {prasaranaDitampilkan.map((item, idx) => {
                        const panjang = Number(item.panjang_m);
                        const lebar = Number(item.lebar_m);
                        const punyaUkuran = panjang > 0 && lebar > 0;
                        const luas = punyaUkuran ? panjang * lebar : null;

                        return (
                          <article key={item.id} className="kartu-prasarana">
                            <div className="kartu-prasarana-atas">
                              <span className="badge-kategori">
                                {item.kategori_label ?? item.kategori}
                              </span>
                              <span className="nomor-ruang">
                                #
                                {String(item.urutan || idx + 1).padStart(
                                  2,
                                  "0",
                                )}
                              </span>
                            </div>
                            <h3>{item.nama}</h3>
                            <div className="dimensi-box">
                              <div>
                                <small>Panjang × Lebar</small>
                                <strong>
                                  {punyaUkuran
                                    ? `${formatAngka(panjang)} × ${formatAngka(lebar)} m`
                                    : "Belum terdata"}
                                </strong>
                              </div>
                              <div className="luas-pill">
                                {luas !== null
                                  ? `${formatAngka(luas)} m²`
                                  : "0 m²"}
                              </div>
                            </div>
                            <div className="kartu-prasarana-bawah">
                              <span
                                className={`status-kondisi ${item.kondisi ? "baik" : "kosong"}`}
                              >
                                {item.kondisi || "Data belum lengkap"}
                              </span>
                              {item.keterangan && (
                                <span className="catatan-ruang">
                                  {item.keterangan}
                                </span>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="guru-tabel-wrap">
                      <table className="guru-tabel">
                        <thead>
                          <tr>
                            <th>No</th>
                            <th>Nama Ruang / Prasarana</th>
                            <th>Kategori</th>
                            <th>Panjang × Lebar</th>
                            <th>Luas</th>
                            <th>Kondisi</th>
                            <th>Keterangan</th>
                          </tr>
                        </thead>
                        <tbody>
                          {prasaranaDitampilkan.map((item, idx) => {
                            const panjang = Number(item.panjang_m);
                            const lebar = Number(item.lebar_m);
                            const punyaUkuran = panjang > 0 && lebar > 0;
                            return (
                              <tr key={item.id}>
                                <td>{idx + 1}</td>
                                <td>
                                  <strong>{item.nama}</strong>
                                </td>
                                <td>{item.kategori_label ?? item.kategori}</td>
                                <td>
                                  {punyaUkuran
                                    ? `${formatAngka(panjang)} × ${formatAngka(lebar)} m`
                                    : "—"}
                                </td>
                                <td>
                                  {punyaUkuran
                                    ? `${formatAngka(panjang * lebar)} m²`
                                    : "—"}
                                </td>
                                <td>{item.kondisi || "—"}</td>
                                <td>{item.keterangan || "—"}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {kategoriAktif === "semua" &&
                    prasaranaTersaring.length > BATAS_AWAL_SEMUA && (
                      <div className="prasarana-aksi">
                        <p className="prasarana-info">
                          Menampilkan {prasaranaDitampilkan.length} dari{" "}
                          {prasaranaTersaring.length} prasarana
                        </p>
                        <button
                          type="button"
                          className="btn-selengkapnya"
                          onClick={() => setTampilkanSemua((prev) => !prev)}
                        >
                          {tampilkanSemua
                            ? "Tampilkan lebih ringkas"
                            : `Lihat semua / Selengkapnya (+${sisaPrasarana} lainnya)`}
                        </button>
                      </div>
                    )}
                </>
              )}
          </Reveal>
        </section>
      </div>
    </>
  );
}
