# Frontend SMP Muhammadiyah 3 Sukolilo

Vite + React + React Router. Tampilan: putih, hijau, kuning (tema Muhammadiyah), font **Plus Jakarta Sans**.

## Menjalankan

```bash
cp .env.example .env     # VITE_API_URL = alamat backend Django
npm install
npm run dev              # http://localhost:5173
npm run build            # hasil di dist/
```

## Yang perlu diganti

| Apa | Di mana |
| --- | --- |
| Warna tema | token `:root` di `src/index.css` |
| Gambar contoh | timpa file di `public/img/` (nama sama), atau unggah foto asli lewat admin Django. Gambar dari API otomatis dipakai |
| Logo | komponen `Logo` di `src/components/Icons.jsx` (sementara berupa matahari 12 sinar). Jika memakai logo Muhammadiyah resmi, cantumkan kredit lisensinya di footer (`Layout.jsx`) |
| Headline hero, tahun berdiri, 3 pilar | `src/config.js` dan `src/pages/Beranda.jsx` |
| Kalimat sambutan kepala sekolah | `SAMBUTAN` di `src/config.js` (foto dan nama diambil dari data pengurus) |

## Struktur

CSS dipisah per halaman/komponen, file `.css` berada di samping file `.jsx`-nya dan diimpor di sana.

```
src/
  index.css          token tema, dasar, tombol, form, animasi (global)
  components/        Layout(.css), PageHero(.css), Kartu(.css), FormPesan(.css), InfoKartu.css, Reveal, Counter, Gambar, Icons, Status
  pages/             Beranda, Profil, Layanan, LayananDetail, Berita, BeritaDetail, Agenda, Kontak, Masuk, Kelola, NotFound
                     (tiap halaman punya .css sendiri; Detail.css dipakai bersama oleh BeritaDetail dan LayananDetail)
  lib/ hooks/        api, auth, format, gambar, useFetch, useTitle
public/img/          gambar contoh (SVG)
```

Animasi otomatis nonaktif untuk pengguna dengan pengaturan `prefers-reduced-motion`.
