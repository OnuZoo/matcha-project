import FormPesan from "../components/FormPesan";
import { Ikon } from "../components/Icons";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { Galat, Memuat } from "../components/Status";
import { useFetch } from "../hooks/useFetch";
import { useTitle } from "../hooks/useTitle";
import "../components/InfoKartu.css";
import "./Kontak.css";

export default function Kontak() {
  useTitle(
    "Kontak",
    "Alamat, email, dan formulir pesan SMP Muhammadiyah 3 Sukolilo.",
  );
  const profil = useFetch("/api/profil/");
  const p = profil.data;

  return (
    <>
      <PageHero
        remah={[{ label: "Kontak" }]}
        judul={
          <>
            Hubungi <em>kami</em>
          </>
        }
        deskripsi="Ada pertanyaan atau ingin berkunjung? Kirim pesan atau temui kami langsung."
      />
      <section className="container page-body">
        <div className="kontak-halaman">
          <div>
            {profil.loading && <Memuat />}
            {profil.error && <Galat error={profil.error} />}
            {p && (
              <div className="info-kolom">
                <Reveal variant="kiri">
                  <div className="info-kartu">
                    <span className="ikon-kotak">
                      <Ikon nama="pin" />
                    </span>
                    <div>
                      <small>Alamat</small>
                      <span>{p.alamat}</span>
                    </div>
                  </div>
                </Reveal>
                {p.telepon && (
                  <Reveal variant="kiri" delay={80}>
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
                {p.email && (
                  <Reveal variant="kiri" delay={160}>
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
                {p.jam_layanan && (
                  <Reveal variant="kiri" delay={240}>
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
            )}
          </div>
          <Reveal variant="kanan" className="kartu-form">
            <h3>Kirim pesan</h3>
            <p>Isi formulir berikut, pesan akan diterima oleh pengurus.</p>
            <FormPesan />
          </Reveal>
        </div>
      </section>
    </>
  );
}
