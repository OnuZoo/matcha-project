import PageHero from "../components/PageHero";
import { Ikon } from "../components/Icons";
import Reveal from "../components/Reveal";
import { Galat, Memuat } from "../components/Status";
import { useFetch } from "../hooks/useFetch";
import { useTitle } from "../hooks/useTitle";
import { hariBulan, tanggalJam } from "../lib/format";
import "./Agenda.css";

function Daftar({ judul, path, kosong, lampau = false }) {
  const { data, loading, error } = useFetch(path);
  return (
    <section className="agenda-bagian">
      <h2>{judul}</h2>
      {loading && <Memuat />}
      {error && <Galat error={error} />}
      {data?.length === 0 && <p className="kosong">{kosong}</p>}
      <ul className="agenda-daftar">
        {data?.map((a, i) => {
          const t = hariBulan(a.waktu_mulai);
          return (
            <Reveal as="li" key={a.id} delay={Math.min(i, 5) * 70}>
              <div className={lampau ? "agenda-kartu lampau" : "agenda-kartu"}>
                <div className="tile-tanggal">
                  <strong>{t.hari}</strong>
                  <span>{t.bulan}</span>
                </div>
                <div>
                  <h3>{a.nama}</h3>
                  <span className="kecil">
                    <Ikon
                      nama="jam"
                      ukuran={13}
                      style={{ verticalAlign: "-2px" }}
                    />{" "}
                    {tanggalJam(a.waktu_mulai)}
                    {" · "}
                    <Ikon
                      nama="pin"
                      ukuran={13}
                      style={{ verticalAlign: "-2px" }}
                    />{" "}
                    {a.tempat}
                  </span>
                  {a.keterangan && <p>{a.keterangan}</p>}
                </div>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

export default function Agenda() {
  useTitle("Agenda", "Agenda mendatang dan yang sudah terlaksana.");
  return (
    <>
      <PageHero
        remah={[{ label: "Agenda" }]}
        judul={
          <>
            Agenda <em>sekolah</em>
          </>
        }
        deskripsi="Jadwal kegiatan yang akan datang dan yang sudah terlaksana."
      />
      <div className="container page-body">
        <Daftar
          judul="Akan datang"
          path="/api/agenda/?waktu=akan-datang"
          kosong="Belum ada agenda mendatang."
        />
        <Daftar
          judul="Sudah terlaksana"
          path="/api/agenda/?waktu=selesai"
          kosong="Belum ada agenda yang terlaksana."
          lampau
        />
      </div>
    </>
  );
}
