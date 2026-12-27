import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHero from "../components/PageHero";
import { Galat, Memuat } from "../components/Status";
import { useTitle } from "../hooks/useTitle";
import { api } from "../lib/api";
import { clearToken } from "../lib/auth";
import { tanggalJam } from "../lib/format";
import "./Kelola.css";

// Ambil daftar dari endpoint kelola (pakai token). Ganti path/reload -> muat ulang.
function useKelolaList(path, reload) {
  const [hasil, setHasil] = useState({ key: null, data: null, error: null });
  const key = `${path}|${reload}`;

  useEffect(() => {
    const controller = new AbortController();
    api(path, { auth: true, signal: controller.signal })
      .then((data) => setHasil({ key, data, error: null }))
      .catch((error) => {
        if (!controller.signal.aborted) setHasil({ key, data: null, error });
      });
    return () => controller.abort();
  }, [path, key]);

  const siap = hasil.key === key;
  return {
    data: siap ? hasil.data : null,
    error: siap ? hasil.error : null,
    loading: !siap,
  };
}

// Token kedaluwarsa/salah (401) -> kembali ke halaman masuk.
function useKeluarKalau401(error) {
  const navigate = useNavigate();
  useEffect(() => {
    if (error?.status === 401) navigate("/masuk", { replace: true });
  }, [error, navigate]);
}

const keLokal = (iso) => {
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);
};

function Paginasi({ data, page, setPage }) {
  if (!data || (!data.next && !data.previous)) return null;
  return (
    <nav className="paginasi">
      <button
        type="button"
        disabled={!data.previous}
        onClick={() => setPage(page - 1)}
      >
        ← Sebelumnya
      </button>
      <span> Halaman {page} </span>
      <button
        type="button"
        disabled={!data.next}
        onClick={() => setPage(page + 1)}
      >
        Berikutnya →
      </button>
    </nav>
  );
}

// ---------- Form tambah / ubah berita ----------

function FormBerita({ awal, onSelesai, onBatal }) {
  const navigate = useNavigate();
  const [f, setF] = useState({
    judul: awal?.judul ?? "",
    ringkasan: awal?.ringkasan ?? "",
    isi: awal?.isi ?? "",
    status: awal?.status ?? "draf",
    tanggal_terbit: awal ? keLokal(awal.tanggal_terbit) : "",
  });
  const [gambar, setGambar] = useState(null);
  const [errors, setErrors] = useState({});
  const [umum, setUmum] = useState("");
  const [mengirim, setMengirim] = useState(false);

  const ubah = (e) => setF({ ...f, [e.target.name]: e.target.value });

  async function kirim(e) {
    e.preventDefault();
    setErrors({});
    setUmum("");
    setMengirim(true);

    const body = new FormData(); // FormData = bisa unggah gambar
    body.append("judul", f.judul);
    body.append("ringkasan", f.ringkasan);
    body.append("isi", f.isi);
    body.append("status", f.status);
    if (f.tanggal_terbit)
      body.append("tanggal_terbit", new Date(f.tanggal_terbit).toISOString());
    if (gambar) body.append("gambar_sampul", gambar);

    try {
      await api(
        awal ? `/api/kelola/berita/${awal.id}/` : "/api/kelola/berita/",
        {
          method: awal ? "PATCH" : "POST",
          body,
          auth: true,
        },
      );
      onSelesai();
    } catch (err) {
      if (err.status === 401) navigate("/masuk", { replace: true });
      else if (err.status === 400 && err.data) setErrors(err.data);
      else setUmum(err.message);
    } finally {
      setMengirim(false);
    }
  }

  const galatField = (nama) =>
    errors[nama]?.map((m) => (
      <span key={m} className="galat-field">
        {m}
      </span>
    ));

  return (
    <form onSubmit={kirim} className="form form-lebar" noValidate>
      <h2>{awal ? "Ubah berita" : "Tambah berita"}</h2>
      <label>
        Judul
        <input name="judul" value={f.judul} onChange={ubah} />
        {galatField("judul")}
      </label>
      <label>
        Ringkasan
        <input name="ringkasan" value={f.ringkasan} onChange={ubah} />
        {galatField("ringkasan")}
      </label>
      <label>
        Isi
        <textarea name="isi" rows={8} value={f.isi} onChange={ubah} />
        {galatField("isi")}
      </label>
      <label>
        Status
        <select name="status" value={f.status} onChange={ubah}>
          <option value="draf">Draf</option>
          <option value="terbit">Terbit</option>
        </select>
        {galatField("status")}
      </label>
      <label>
        Tanggal terbit (kosongkan = sekarang)
        <input
          type="datetime-local"
          name="tanggal_terbit"
          value={f.tanggal_terbit}
          onChange={ubah}
        />
        {galatField("tanggal_terbit")}
      </label>
      <label>
        Gambar sampul (maks. 4 MB)
        {awal?.gambar_sampul && " — sudah ada, pilih file untuk mengganti"}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files[0] ?? null;
            // Vercel menolak request di atas 4,5 MB.
            const kebesaran = file && file.size > 4 * 1024 * 1024;
            e.target.setCustomValidity(
              kebesaran ? "Ukuran gambar maksimal 4 MB." : "",
            );
            e.target.reportValidity();
            setGambar(kebesaran ? null : file);
          }}
        />
        {galatField("gambar_sampul")}
      </label>
      {umum && (
        <p className="status galat" role="alert">
          {umum}
        </p>
      )}
      <div className="baris-tombol">
        <button type="submit" disabled={mengirim}>
          {mengirim ? "Menyimpan…" : "Simpan"}
        </button>
        <button type="button" className="sekunder" onClick={onBatal}>
          Batal
        </button>
      </div>
    </form>
  );
}

// ---------- Tab berita ----------

function TabBerita() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [reload, setReload] = useState(0);
  const [form, setForm] = useState(null); // null | 'baru' | objek berita
  const [galatHapus, setGalatHapus] = useState("");
  const { data, loading, error } = useKelolaList(
    `/api/kelola/berita/?page=${page}`,
    reload,
  );
  useKeluarKalau401(error);

  async function hapus(b) {
    if (!window.confirm(`Hapus berita "${b.judul}"?`)) return;
    setGalatHapus("");
    try {
      await api(`/api/kelola/berita/${b.id}/`, {
        method: "DELETE",
        auth: true,
      });
      setPage(1);
      setReload((r) => r + 1);
    } catch (err) {
      if (err.status === 401) navigate("/masuk", { replace: true });
      else setGalatHapus(err.message);
    }
  }

  if (form) {
    return (
      <FormBerita
        awal={form === "baru" ? null : form}
        onBatal={() => setForm(null)}
        onSelesai={() => {
          setForm(null);
          setReload((r) => r + 1);
        }}
      />
    );
  }

  return (
    <section>
      <p>
        <button type="button" onClick={() => setForm("baru")}>
          + Tambah berita
        </button>
      </p>
      {loading && <Memuat />}
      {error && error.status !== 401 && <Galat error={error} />}
      {galatHapus && (
        <p className="status galat" role="alert">
          {galatHapus}
        </p>
      )}
      {data?.results.length === 0 && <p>Belum ada berita.</p>}
      {data?.results.length > 0 && (
        <div className="tabel-gulir">
          <table className="tabel">
            <thead>
              <tr>
                <th>Judul</th>
                <th>Status</th>
                <th>Tanggal terbit</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {data.results.map((b) => (
                <tr key={b.id}>
                  <td>{b.judul}</td>
                  <td>{b.status === "terbit" ? "Terbit" : "Draf"}</td>
                  <td>{tanggalJam(b.tanggal_terbit)}</td>
                  <td className="baris-tombol">
                    <button
                      type="button"
                      className="sekunder"
                      onClick={() => setForm(b)}
                    >
                      Ubah
                    </button>
                    <button
                      type="button"
                      className="bahaya"
                      onClick={() => hapus(b)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Paginasi data={data} page={page} setPage={setPage} />
    </section>
  );
}

// ---------- Tab pesan masuk ----------

function TabPesan() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [reload, setReload] = useState(0);
  const [galatTandai, setGalatTandai] = useState("");
  const { data, loading, error } = useKelolaList(
    `/api/kelola/pesan/?page=${page}`,
    reload,
  );
  useKeluarKalau401(error);

  async function tandai(p) {
    setGalatTandai("");
    try {
      await api(`/api/kelola/pesan/${p.id}/`, {
        method: "PATCH",
        body: { sudah_dibaca: true },
        auth: true,
      });
      setReload((r) => r + 1);
    } catch (err) {
      if (err.status === 401) navigate("/masuk", { replace: true });
      else setGalatTandai(err.message);
    }
  }

  return (
    <section>
      {loading && <Memuat />}
      {error && error.status !== 401 && <Galat error={error} />}
      {galatTandai && (
        <p className="status galat" role="alert">
          {galatTandai}
        </p>
      )}
      {data?.results.length === 0 && <p>Belum ada pesan masuk.</p>}
      {data?.results.map((p) => (
        <article key={p.id} className="kartu pesan">
          <p>
            <strong>{p.subjek}</strong>{" "}
            {p.sudah_dibaca ? (
              <span className="kecil">(sudah dibaca)</span>
            ) : (
              <span className="belum-dibaca">● BELUM DIBACA</span>
            )}
          </p>
          <p className="kecil">
            {p.nama} &lt;{p.email}&gt; · {tanggalJam(p.waktu_kirim)}
          </p>
          <p className="teks">{p.pesan}</p>
          {!p.sudah_dibaca && (
            <button type="button" onClick={() => tandai(p)}>
              Tandai sudah dibaca
            </button>
          )}
        </article>
      ))}
      <Paginasi data={data} page={page} setPage={setPage} />
    </section>
  );
}

// ---------- Halaman Kelola ----------

export default function Kelola() {
  useTitle("Kelola", "Dashboard pengurus untuk berita dan pesan masuk.");
  const navigate = useNavigate();
  const [tab, setTab] = useState("berita");

  function keluar() {
    clearToken();
    navigate("/masuk");
  }

  return (
    <>
      <PageHero
        remah={[{ label: "Kelola" }]}
        judul={
          <>
            Kelola <em>konten</em>
          </>
        }
        deskripsi="Tambah dan ubah berita, serta baca pesan yang masuk dari pengunjung."
      />
      <section className="container page-body">
        <div className="kelola-tab">
          <div className="baris-tombol">
            <button
              type="button"
              className={tab === "berita" ? "" : "sekunder"}
              onClick={() => setTab("berita")}
            >
              Berita
            </button>
            <button
              type="button"
              className={tab === "pesan" ? "" : "sekunder"}
              onClick={() => setTab("pesan")}
            >
              Pesan masuk
            </button>
            <button type="button" className="bahaya" onClick={keluar}>
              Keluar
            </button>
          </div>
        </div>
        {tab === "berita" ? <TabBerita /> : <TabPesan />}
      </section>
    </>
  );
}
