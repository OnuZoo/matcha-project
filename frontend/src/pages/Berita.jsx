import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Ikon } from "../components/Icons";
import { KartuBerita } from "../components/Kartu";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { Galat, Rangka } from "../components/Status";
import { useFetch } from "../hooks/useFetch";
import { useTitle } from "../hooks/useTitle";
import "./Berita.css";

const UKURAN_HALAMAN = 6;

function ekstrakBerita(payload) {
  if (Array.isArray(payload)) {
    return {
      results: payload,
      count: payload.length,
      previous: null,
      next: null,
    };
  }
  return {
    results: Array.isArray(payload?.results) ? payload.results : [],
    count: Number(payload?.count) || 0,
    previous: payload?.previous ?? null,
    next: payload?.next ?? null,
  };
}

export default function Berita() {
  useTitle(
    "Berita",
    "Berita dan kegiatan terbaru SMP Muhammadiyah 3 Sukolilo.",
  );
  // Halaman dan kata kunci disimpan di URL: /berita?page=2&q=pengajian
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Number(params.get("page")) || 1);
  const q = params.get("q") || "";
  const [kata, setKata] = useState(q);

  useEffect(() => {
    setKata(q);
  }, [q]);

  const { data, loading, error } = useFetch(
    `/api/berita/?page=${page}&search=${encodeURIComponent(q)}`,
  );

  const daftar = ekstrakBerita(data);
  const totalHalaman = Math.max(1, Math.ceil(daftar.count / UKURAN_HALAMAN));

  function cari(e) {
    e.preventDefault();
    const baru = {};
    const bersih = kata.trim();
    if (bersih) baru.q = bersih;
    setParams(baru); // kembali ke halaman 1
  }

  function ke(halaman) {
    const baru = {};
    if (q) baru.q = q;
    if (halaman > 1) baru.page = halaman;
    setParams(baru);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <PageHero
        remah={[{ label: "Berita" }]}
        judul={
          <>
            Berita <em>terbaru</em>
          </>
        }
        deskripsi="Kabar kegiatan, prestasi, dan informasi dari sekolah."
      />
      <section className="container page-body">
        <form onSubmit={cari} className="cari" role="search">
          <input
            type="search"
            value={kata}
            onChange={(e) => setKata(e.target.value)}
            placeholder="Cari berita…"
            aria-label="Cari berita"
          />
          <button type="submit">
            <Ikon nama="kirim" ukuran={16} /> Cari
          </button>
        </form>

        {loading && <Rangka jumlah={3} tinggi="20rem" />}
        {error && <Galat error={error} />}
        {!loading && !error && daftar.results.length === 0 && (
          <p className="kosong">Tidak ada berita yang cocok.</p>
        )}

        <div className="grid-halaman">
          {daftar.results.map((b, i) => (
            <Reveal
              key={`${page}-${b.id ?? b.slug ?? i}`}
              delay={(i % 3) * 90}
              className="rev-penuh"
            >
              <KartuBerita b={b} i={i} />
            </Reveal>
          ))}
        </div>

        {data && (
          <nav className="paginasi" aria-label="Halaman berita">
            <button
              type="button"
              disabled={!daftar.previous}
              onClick={() => ke(page - 1)}
            >
              ← Sebelumnya
            </button>
            <span>
              {" "}
              Halaman {page} dari {totalHalaman}{" "}
            </span>
            <button
              type="button"
              disabled={!daftar.next}
              onClick={() => ke(page + 1)}
            >
              Berikutnya →
            </button>
          </nav>
        )}
      </section>
    </>
  );
}
