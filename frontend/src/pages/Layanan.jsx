import { useMemo } from "react";
import { Link } from "react-router-dom";
import Gambar from "../components/Gambar";
import { KartuLayanan } from "../components/Kartu";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { Galat, Rangka } from "../components/Status";
import { GAMBAR } from "../config";
import { useFetch } from "../hooks/useFetch";
import { useTitle } from "../hooks/useTitle";
import { contoh } from "../lib/gambar";
import { urlMedia } from "../lib/media";
import "./Layanan.css";

const BACKEND_MEDIA_BASE = (
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_BACKEND_URL ||
  "http://127.0.0.1:8000"
).replace(/\/+$/, "");

function ekstrakList(payload) {
  if (Array.isArray(payload)) return payload;
  return payload?.results ?? [];
}

function denganCacheBust(url, penanda) {
  if (!url || !penanda) return url;
  if (/^(data:|blob:)/i.test(url)) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}v=${encodeURIComponent(String(penanda))}`;
}

function srcSeedAman(nilai, cadangan = "") {
  let raw = String(nilai ?? "").trim();
  if (!raw) return cadangan;
  if (/^(https?:\/\/|data:|blob:)/i.test(raw)) return raw;

  raw = raw
    .replace(/^\/?(backend\/)?konten\/seed\/gambar\//i, "")
    .replace(/^\/?seed\/gambar\//i, "")
    .replace(/^\/?media\//i, "")
    .replace(/^\/+/, "");

  const pathMedia = `/media/${raw}`;
  const dariHelper = urlMedia(pathMedia, "");
  if (dariHelper) return dariHelper;

  return `${BACKEND_MEDIA_BASE}${pathMedia}`;
}

function ambilSrcGambar(item, cadangan) {
  const rawGambar = item?.gambar ?? item?.foto ?? item?.gambar_url ?? "";
  if (!String(rawGambar ?? "").trim()) return cadangan;
  const penanda =
    item?.diperbarui_pada ?? item?.updated_at ?? item?.id ?? rawGambar;
  return denganCacheBust(srcSeedAman(rawGambar, cadangan), penanda);
}

export default function Layanan() {
  useTitle(
    "Layanan",
    "Program unggulan, ekstrakurikuler, dan layanan sekolah.",
  );
  const { data, loading, error } = useFetch("/api/layanan/");

  const daftar = ekstrakList(data);

  const kelompok = useMemo(() => {
    const unggulan = daftar.filter((item) => item.kategori === "unggulan");
    const kompetensi = daftar.filter((item) => item.kategori === "kompetensi");
    const bermutu = daftar.filter((item) => item.kategori === "bermutu");
    const ekstrakurikuler = daftar.filter(
      (item) => item.kategori === "ekstrakurikuler",
    );
    return { unggulan, kompetensi, bermutu, ekstrakurikuler };
  }, [daftar]);

  return (
    <>
      <PageHero
        remah={[{ label: "Layanan" }]}
        judul={
          <>
            Layanan &amp; <em>program</em>
          </>
        }
        deskripsi="Pembelajaran, pembinaan karakter, capaian kompetensi, dan pengembangan bakat peserta didik."
      />

      <div className="container page-body">
        {loading && <Rangka jumlah={4} tinggi="22rem" />}
        {error && <Galat error={error} />}

        {!loading && !error && (
          <>
            {daftar.length === 0 && (
              <p className="kosong">Belum ada layanan.</p>
            )}

            {kelompok.unggulan.length > 0 && (
              <section className="layanan-blok" aria-label="Program Unggulan">
                <div className="layanan-head">
                  <div>
                    <span className="eyebrow">Pilar Utama</span>
                    <h2
                      className="layanan-judul"
                      title="Program Unggulan Sekolah"
                    >
                      Program <em>Unggulan</em>
                    </h2>
                    <p className="layanan-sub">
                      Program inti yang membentuk karakter Islami, literasi
                      multibahasa, proyek, dan ekosistem digital.
                    </p>
                  </div>
                  <span className="layanan-count">
                    {kelompok.unggulan.length} Program
                  </span>
                </div>

                <div className="grid-halaman empat">
                  {kelompok.unggulan.map((l, i) => {
                    const cadangan = contoh("layanan", i) ?? GAMBAR.kelas ?? "";
                    const gambarAman = ambilSrcGambar(l, cadangan);
                    const itemAman = { ...l, gambar: gambarAman };

                    return (
                      <Reveal
                        key={l.id ?? l.slug ?? i}
                        delay={(i % 4) * 90}
                        className="rev-penuh"
                      >
                        <div title={`${l.nama} — ${l.ringkasan}`}>
                          <KartuLayanan l={itemAman} i={i} unggulan={i === 0} />
                        </div>
                      </Reveal>
                    );
                  })}
                </div>
              </section>
            )}

            {kelompok.kompetensi.length > 0 && (
              <section
                className="kompetensi-blok"
                aria-label="Capaian Kompetensi"
              >
                <div className="layanan-head">
                  <div>
                    <span className="eyebrow">Target Lulusan</span>
                    <h2
                      className="layanan-judul"
                      title="Capaian Kompetensi Siswa"
                    >
                      Capaian <em>Kompetensi</em>
                    </h2>
                    <p className="layanan-sub">
                      Standar kemampuan ibadah, bahasa, konsep pembelajaran, dan
                      penguasaan IPTEK peserta didik.
                    </p>
                  </div>
                  <span className="layanan-count">
                    {kelompok.kompetensi.length} Capaian
                  </span>
                </div>

                <div className="kompetensi-grid">
                  {kelompok.kompetensi.map((item, idx) => (
                    <article
                      key={item.id ?? item.slug ?? idx}
                      className="kompetensi-kartu"
                      title={`${item.nama} — ${item.ringkasan}`}
                    >
                      <div className="kompetensi-atas">
                        <span className="kompetensi-indeks">0{idx + 1}</span>
                        <span className="kompetensi-label">Kompetensi</span>
                      </div>
                      <h3>{item.nama}</h3>
                      <p>{item.ringkasan}</p>
                      {item.slug && (
                        <Link
                          to={`/layanan/${item.slug}`}
                          className="kompetensi-link"
                        >
                          Detail capaian →
                        </Link>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {kelompok.bermutu.length > 0 && (
              <section className="bermutu-panel" aria-label="Program BERMUTU">
                <div className="bermutu-head">
                  <div>
                    <span className="bermutu-kicker">
                      Agenda &amp; Pembiasaan
                    </span>
                    <h2
                      className="bermutu-judul"
                      title="Program BERMUTU Sekolah"
                    >
                      Program BERMUTU
                    </h2>
                    <p className="bermutu-sub">
                      Rangkaian kegiatan pembiasaan, penguatan literasi,
                      asesmen, hingga agenda tahunan sekolah.
                    </p>
                  </div>
                  <div
                    className="bermutu-badge-total"
                    title="Jumlah Program BERMUTU aktif"
                  >
                    <strong>{kelompok.bermutu.length}</strong>
                    <span>Agenda Aktif</span>
                  </div>
                </div>

                <div className="bermutu-grid">
                  {kelompok.bermutu.map((item, idx) => (
                    <article
                      key={item.id ?? item.slug ?? idx}
                      className="bermutu-kartu"
                      title={`${item.nama} — ${item.ringkasan}`}
                    >
                      <div className="bermutu-kartu-atas">
                        <span className="bermutu-no">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="bermutu-pill">BERMUTU</span>
                      </div>
                      <h3 title={item.nama}>{item.nama}</h3>
                      <p title={item.ringkasan}>{item.ringkasan}</p>
                      {item.slug && (
                        <Link
                          to={`/layanan/${item.slug}`}
                          className="bermutu-aksi"
                          title={`Lihat detail ${item.nama}`}
                        >
                          Lihat detail <span>↗</span>
                        </Link>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {kelompok.ekstrakurikuler.length > 0 && (
              <section className="ekskul-blok" aria-label="Ekstrakurikuler">
                <div className="layanan-head">
                  <div>
                    <span className="eyebrow">Minat &amp; Bakat</span>
                    <h2
                      className="layanan-judul"
                      title="Ekstrakurikuler Sekolah"
                    >
                      Ekstra<em>kurikuler</em>
                    </h2>
                    <p className="layanan-sub">
                      Wadah pengembangan kepemimpinan, bela diri, seni, dan
                      kreativitas siswa di luar jam pelajaran.
                    </p>
                  </div>
                  <span className="layanan-count">
                    {kelompok.ekstrakurikuler.length} Ekskul
                  </span>
                </div>

                <div className="ekskul-grid">
                  {kelompok.ekstrakurikuler.map((item, idx) => {
                    const cadangan =
                      contoh("layanan", idx) ?? GAMBAR.kelas ?? "";
                    const srcGambar = ambilSrcGambar(item, cadangan);

                    return (
                      <article
                        key={item.id ?? item.slug ?? idx}
                        className="ekskul-kartu"
                        title={`${item.nama} — ${item.ringkasan}`}
                      >
                        <div className="ekskul-media">
                          <Gambar
                            key={srcGambar}
                            src={srcGambar}
                            cadangan={cadangan}
                            alt={item.nama}
                            loading="eager"
                          />
                          <span className="ekskul-badge">Ekstrakurikuler</span>
                        </div>
                        <div className="ekskul-body">
                          <h3>{item.nama}</h3>
                          <p>{item.ringkasan}</p>
                          {item.slug && (
                            <Link
                              to={`/layanan/${item.slug}`}
                              className="ekskul-link"
                            >
                              Lihat kegiatan →
                            </Link>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </>
  );
}
