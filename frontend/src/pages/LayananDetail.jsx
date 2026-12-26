import { Link, useParams } from "react-router-dom";
import Gambar from "../components/Gambar";
import { Ikon } from "../components/Icons";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { Galat, Memuat } from "../components/Status";
import { useFetch } from "../hooks/useFetch";
import { useTitle } from "../hooks/useTitle";
import { contoh } from "../lib/gambar";
import NotFound from "./NotFound";
import "./Detail.css";

export default function LayananDetail() {
  const { slug } = useParams();
  const { data, loading, error } = useFetch(`/api/layanan/${slug}/`);
  useTitle(data?.nama || "Layanan", data?.ringkasan);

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

  return (
    <>
      <PageHero
        remah={[{ to: "/layanan", label: "Layanan" }, { label: data.nama }]}
        judul={data.nama}
        deskripsi={data.ringkasan}
      />
      <article className="container page-body">
        <div className="detail-grid satu">
          <Reveal>
            <div className="detail-foto">
              <Gambar
                src={data.gambar}
                cadangan={contoh("layanan", 0)}
                loading="eager"
              />
            </div>
            <p className="teks prosa">{data.deskripsi}</p>
            <Link to="/layanan" className="tautan-balik">
              <Ikon
                nama="panah"
                ukuran={16}
                style={{ transform: "scaleX(-1)" }}
              />{" "}
              Semua layanan
            </Link>
          </Reveal>
        </div>
      </article>
    </>
  );
}
