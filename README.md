# Website AUM Muhammadiyah — SMP Muhammadiyah 3 Sukolilo

Tugas 2 — Pemrograman Web berbasis Framework (TIF1336): membangun website PRM/AUM dengan arsitektur terpisah menggunakan **Django REST Framework (DRF)** dan **Vite + React**.

> Website ini dibuat untuk tugas kuliah, **bukan website resmi** SMP Muhammadiyah 3 Sukolilo.

---

## Identitas Mahasiswa

| No | Nama Lengkap | NIM | Peran Utama |
|---|---|---|---|
| 1 | **Muhammad Irsyad Al Farizi** | `L200240034` | Backend (Django + DRF), pengujian, Docker, dan deployment |
| 2 | **Kayla Raniahasna Aryadewi** | `L200240008` | Frontend (desain UI), fitur data sekolah, dan konten visual |

---

## Tabel Kontribusi Anggota

Disusun berdasarkan riwayat commit repositori.

| Anggota | Rincian Kontribusi |
|---|---|
| **Muhammad Irsyad Al Farizi** | Model data, admin, custom permission, serializer, views, dan URL API; unit test; `seed_data`; halaman awal frontend dan dashboard `/kelola`; perbaikan media; konten dan gambar berita; konfigurasi Docker; persiapan Supabase Storage dan batas unggah gambar. |
| **Kayla Raniahasna Aryadewi** | Setup awal frontend; desain ulang tampilan halaman (beranda, header, footer, dan halaman lainnya); foto dan aset; fitur guru, prasarana, program unggulan, dan ekstrakurikuler (backend dan frontend); perbaikan bug. |

> **Catatan akun:** commit dari akun **kaylacodesorg** dan **kaylaraniahasna** dibuat oleh orang yang sama, yaitu Kayla Raniahasna Aryadewi.

---

## Objek AUM yang Dipilih

- **Nama:** SMP Muhammadiyah 3 Sukolilo (NPSN 20338956)
- **Jenis:** AUM Pendidikan
- **Wilayah:** Kecamatan Sukolilo, Kabupaten Pati, Jawa Tengah 59172
- **Organisasi Induk:** PDM Kabupaten Pati
- **Pengurus pemberi izin:** —

### Tabel Sumber Data

| Data | Sumber | Tanggal Diambil |
|---|---|---|
| Profil, sejarah, visi, dan misi | Triyono(Kepala Sekolah) | 13 Desember |
| Pengurus, guru, dan tenaga kependidikan | Triyono(Kepala Sekolah) | 13 Desember |
| Program, layanan, dan ekstrakurikuler | Triyono(Kepala Sekolah) | 13 Desember |
| Prasarana | Triyono(Kepala Sekolah) | 13 Desember |
| Berita, prestasi, dan agenda | Triyono(Kepala Sekolah) | 13 Desember |
| Foto | Internet | 13 Desember |
| Kontak sekolah dan tautan terkait | Triyono(Kepala Sekolah) | 13 Desember |
| Logo Muhammadiyah (K. H. Siradj Dahlan, vektor oleh Hibensis, CC BY-SA 4.0) | Wikimedia Commons (`File:Muhammadiyah.svg`) | Belum |

---

## Kode yang Dipakai Ulang dari Tugas 1

Sumber: [Kelompok-E-web-pcm-dengan-django](https://github.com/OnuZoo/Kelompok-E-web-pcm-dengan-django) (website PCM Baki, kelompok lama Irsyad).

| Bagian | Penyesuaian di proyek ini |
|---|---|
| Konfigurasi Django dan environment variable | Ditambah DRF, JWT, CORS, throttling, dan object storage |
| Model profil, pengurus (dari `Pimpinan`), berita, agenda, pesan masuk, dan tautan | Disesuaikan untuk sekolah dan REST API |
| Pengaturan Django admin | Disesuaikan dengan model baru |
| Perintah seed (`seed_pcm` → `seed_data`) | Isi data diganti dengan data SMP Muhammadiyah 3 Sukolilo |
| Dasar konfigurasi Docker | Diubah menjadi service `db`, `api`, dan `web` |

---

## Teknologi

- **Backend:** Python 3.14, Django 6.1, Django REST Framework, Simple JWT, drf-spectacular, django-cors-headers, django-storages, Gunicorn, WhiteNoise, uv
- **Frontend:** React 19, Vite 8, React Router 7
- **Database:** SQLite (lokal), PostgreSQL (Docker dan produksi)

---

## Arsitektur Sistem

```mermaid
flowchart TD
    B[Browser Pengguna] -->|HTTPS| F["Frontend: Vite + React<br/>Vercel<br/>smpmuga.irsyadalfarizi.my.id"]
    F -->|"REST API (JSON + Bearer JWT)"| A["Backend: Django + DRF<br/>Vercel<br/>api.smpmuga.irsyadalfarizi.my.id"]
    A -->|PostgreSQL| D[("Database<br/>Supabase PostgreSQL")]
    A -->|Protokol S3| S[("Media unggahan<br/>Supabase Storage")]
```

---

## Halaman dan Endpoint

| Halaman | Isi |
|---|---|
| `/`, `/profil`, `/layanan`, `/layanan/:slug` | Beranda, profil sekolah, dan program |
| `/berita`, `/berita/:slug`, `/agenda`, `/kontak` | Berita, agenda, dan formulir kontak |
| `/masuk`, `/kelola` | Login dan dashboard pengurus |

| Endpoint | Akses |
|---|---|
| `GET /api/profil/`, `/api/pengurus/`, `/api/guru/`, `/api/prasarana/` | Publik |
| `GET /api/layanan/`, `/api/berita/`, `/api/agenda/`, `/api/tautan/` | Publik |
| `POST /api/pesan/` | Publik, dibatasi 5 pesan per jam |
| `POST /api/auth/token/`, `/api/auth/token/refresh/` | Login JWT |
| `/api/kelola/berita/`, `/api/kelola/pesan/` | Khusus staf |

---

## URL Produksi dan Pemilihan Platform

- **Frontend:** https://smpmuga.irsyadalfarizi.my.id/
- **REST API:** https://api.smpmuga.irsyadalfarizi.my.id/api/
- **Swagger UI:** https://api.smpmuga.irsyadalfarizi.my.id/api/docs/
- **OpenAPI Schema:** https://api.smpmuga.irsyadalfarizi.my.id/api/schema/
- **Django Admin:** https://api.smpmuga.irsyadalfarizi.my.id/admin/

### Alasan Pemilihan Platform

1. **Vercel (frontend dan backend):** dapat melakukan deploy langsung dari monorepo GitHub, mendukung Vite dan Django, serta menyediakan HTTPS dan domain kustom.
2. **Supabase (database dan media):** menyediakan PostgreSQL dan object storage yang kompatibel dengan S3 dalam satu layanan, sehingga gambar unggahan tetap ada setelah redeploy.

---

## Domain dan DNS

- **Domain:** `irsyadalfarizi.my.id`
- **Registrar:** [Rumahweb](https://new.clientzone.rumahweb.com/)

| Tipe | Domain | Destinasi | TTL | Keterangan |
|---|---|---|---|---|
| `CNAME` | `smpmuga.irsyadalfarizi.my.id.` | `12d101b15c050215.vercel-dns-017.com` | 14400 | Frontend |
| `CNAME` | `api.smpmuga.irsyadalfarizi.my.id.` | `5e7a5ab171e23c34.vercel-dns-017.com` | 14400 | Backend API |

---

## Environment Variable

Contoh tanpa nilai rahasia ada di [`backend/.env.example`](backend/.env.example) dan [`frontend/.env.example`](frontend/.env.example). File `.env` tidak boleh di-commit.

| Variabel | Keterangan |
|---|---|
| `SECRET_KEY` | Kunci rahasia Django (wajib diisi) |
| `DEBUG` | `True` untuk lokal, `False` di produksi |
| `ALLOWED_HOSTS` | Domain API yang diizinkan, dipisah koma |
| `CSRF_TRUSTED_ORIGINS` | Domain API lengkap dengan `https://` |
| `CORS_ALLOWED_ORIGINS` | Domain frontend yang boleh mengakses API |
| `DATABASE_URL` | Kosong berarti SQLite; isi dengan URL PostgreSQL untuk produksi |
| `S3_BUCKET`, `S3_ENDPOINT_URL`, `S3_REGION` | Konfigurasi Supabase Storage |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_PUBLIC_DOMAIN` | Kunci dan domain publik Storage |
| `VITE_API_URL` (frontend) | URL backend tanpa `/api`; produksi: `https://api.smpmuga.irsyadalfarizi.my.id` |

---

## Penyimpanan Token (JWT)

- **Lokasi:** access token disimpan di **`sessionStorage`** dengan key `access_token`, lalu dikirim lewat header `Authorization: Bearer <token>`. Token hilang saat tab ditutup.
- **Risiko:** `sessionStorage` dapat dibaca JavaScript pada origin yang sama, sehingga token bisa dicuri jika ada celah **XSS**.
- **Kedaluwarsa:** access token berlaku 30 menit. Jika API membalas `401`, token dihapus dan pengguna diarahkan ke `/masuk`. Refresh token belum dipakai oleh frontend, jadi pengguna perlu login ulang.

---

## Menjalankan di Laptop

Prasyarat: Python 3.14, uv, dan Node.js LTS.

### Backend

```bash
cd backend
cp .env.example .env      # isi SECRET_KEY terlebih dahulu
uv sync
uv run python manage.py migrate
uv run python manage.py seed_data
uv run python manage.py createsuperuser
uv run python manage.py runserver
```

API: `http://localhost:8000/api/` · Swagger: `http://localhost:8000/api/docs/`

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend: `http://localhost:5173`

### Pengujian Backend

```bash
cd backend
uv run python manage.py test
```

---

## Menjalankan dengan Docker

```bash
docker compose up --build
```

Setelah service berjalan, buka terminal baru:

```bash
docker compose exec api uv run python manage.py seed_data
docker compose exec api uv run python manage.py createsuperuser
```

- **Frontend:** `http://localhost:3000`
- **API:** `http://localhost:8000/api/`
- **Swagger UI:** `http://localhost:8000/api/docs/`

---

## Akun Demo dan Video

- **Akun staf demo:** dikirim terpisah melalui Google Classroom, tidak disimpan di repositori.
- **Video demo:** menyusul.
