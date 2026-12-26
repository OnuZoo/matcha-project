import { Link } from "react-router-dom";
import { Ikon } from "../components/Icons";
import { useTitle } from "../hooks/useTitle";
import "./NotFound.css";

export default function NotFound() {
  useTitle("Halaman tidak ditemukan", "Halaman yang Anda cari tidak tersedia.");
  return (
    <section className="container nf">
      <div className="nf-angka">
        4<em>0</em>4
      </div>
      <h1 style={{ fontSize: "1.8rem" }}>Halaman tidak ditemukan</h1>
      <p>Alamat yang Anda buka tidak ada atau sudah dipindahkan.</p>
      <Link to="/" className="tombol tombol-kuning tombol-lg">
        Kembali ke beranda <Ikon nama="panah" ukuran={18} className="panah" />
      </Link>
    </section>
  );
}
