import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Ikon, Logo } from "../components/Icons";
import { useTitle } from "../hooks/useTitle";
import { api } from "../lib/api";
import { setToken } from "../lib/auth";
import "./Masuk.css";

export default function Masuk() {
  useTitle("Masuk", "Halaman masuk pengurus website.");
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [pesan, setPesan] = useState("");
  const [mengirim, setMengirim] = useState(false);

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function kirim(e) {
    e.preventDefault();
    setPesan("");
    setMengirim(true);
    try {
      const data = await api("/api/auth/token/", {
        method: "POST",
        body: form,
      });
      setToken(data.access);
      // TODO: simpan data.refresh dan perbarui token via /api/auth/token/refresh/
      navigate("/kelola");
    } catch (err) {
      setPesan(
        err.status === 401
          ? "Nama pengguna atau kata sandi salah."
          : err.status === 0
            ? "API tidak dapat dihubungi."
            : err.message,
      );
    } finally {
      setMengirim(false);
    }
  }

  return (
    <section className="masuk-wrap">
      <div
        className="container"
        style={{ display: "grid", placeItems: "center" }}
      >
        <div className="kartu-form">
          <span className="masuk-ikon">
            <Logo ukuran={30} />
          </span>
          <h1 style={{ fontSize: "1.6rem" }}>Masuk pengurus</h1>
          <p>Khusus pengurus untuk mengelola berita dan pesan masuk.</p>
          <form onSubmit={kirim} className="form">
            <label>
              Nama pengguna
              <input
                name="username"
                value={form.username}
                onChange={ubah}
                autoComplete="username"
                required
              />
            </label>
            <label>
              Kata sandi
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={ubah}
                autoComplete="current-password"
                required
              />
            </label>
            {pesan && (
              <p className="status galat" role="alert">
                {pesan}
              </p>
            )}
            <button
              type="submit"
              className="tombol-kuning tombol-lg tombol-blok"
              disabled={mengirim}
            >
              {mengirim ? (
                "Memproses…"
              ) : (
                <>
                  Masuk <Ikon nama="panah" ukuran={18} className="panah" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
