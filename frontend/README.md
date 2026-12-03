# Frontend (Vite + React)

Butuh Node.js LTS (>= 22).

```bash
cd frontend
cp .env.example .env     # lalu sesuaikan VITE_API_URL bila perlu
npm install
npm run dev              # http://localhost:5173
```

Backend Django harus jalan di `VITE_API_URL` (default `http://localhost:8000`),
dan `backend/.env` berisi `CORS_ALLOWED_ORIGINS=http://localhost:5173`.

Perintah lain: `npm run build`, `npm run lint`.

## Struktur `src/`

- `config.js`: nama situs (ganti setelah objek dipilih)
- `lib/api.js`: fungsi `api()` untuk memanggil Django. `lib/auth.js`: token login
- `hooks/useFetch.js`: GET dengan state loading/error. `hooks/useTitle.js`: judul tab
- `components/`: `Layout` (header, footer), `ProtectedRoute`, `Status`
- `pages/`: satu file per halaman di tabel B1/B2 tugas. Banyak yang masih TODO.
