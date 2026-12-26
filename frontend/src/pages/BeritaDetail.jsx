import { Link, useParams } from "react-router-dom";
import Gambar from "../components/Gambar";
import { Ikon } from "../components/Icons";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { Galat, Memuat } from "../components/Status";
import { useFetch } from "../hooks/useFetch";
import { useTitle } from "../hooks/useTitle";
import { contoh } from "../lib/gambar";
import { tanggal } from "../lib/format";
import NotFound from "./NotFound";
import "./Detail.css";

export default function BeritaDetail() {
  const { slug } = useParams();
  const { data, loading, error } = useFetch(`/api/berita/${slug}/`);
  const lain = useFetch("/api/berita/");
  useTitle(data?.judul || "Berita", data?.ringkasan);

  if (loading)
    return (
      <div className="container page-body">
        <Memuat />
      </div>
    );
  if (error?.status === 404) return <NotFound />;
  if (error)
    return (
      <div className="container page-body">
        <Galat error={error} />
      </div>
    );

  const lainnya =
    lain.data?.results.filter((b) => b.slug !== slug).slice(0, 3) ?? [];

  return (
    <>
      <PageHero
        remah={[{ to: "/berita", label: "Berita" }, { label: "Detail" }]}
        judul={data.judul}
      >
        <p className="meta" style={{ margin: "1.1rem 0 0" }}>
          <Ikon nama="kalender" ukuran={15} /> {tanggal(data.tanggal_terbit)}
        </p>
      </PageHero>

      <div className="container page-body">
        <div
          className={lainnya.length > 0 ? "detail-grid" : "detail-grid satu"}
        >
          <Reveal as="article">
            <div className="detail-foto">
              <Gambar
                src={data.gambar_sampul}
                cadangan={contoh("berita", 0)}
                loading="eager"
              />
            </div>
            <div className="teks prosa isi-berita">{data.isi}</div>
            <Link to="/berita" className="tautan-balik">
              <Ikon
                nama="panah"
                ukuran={16}
                style={{ transform: "scaleX(-1)" }}
              />{" "}
              Semua berita
            </Link>
          </Reveal>

          {lainnya.length > 0 && (
            <Reveal as="aside" variant="kanan" className="samping">
              <h2>Berita lainnya</h2>
              <ul>
                {lainnya.map((b, i) => (
                  <li key={b.id}>
                    <Link to={`/berita/${b.slug}`}>
                      <Gambar
                        src={b.gambar_sampul}
                        cadangan={contoh("berita", i + 1)}
                      />
                      <span>{b.judul}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>
    </>
  );
}
