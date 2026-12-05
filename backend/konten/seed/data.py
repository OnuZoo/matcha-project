"""Data riil untuk seed_data. ISI file ini dengan data sekolah.

Aturan (README Tugas 2):
- Jangan mengarang data. Kalau belum ada, kosongkan ("") atau tulis "belum tersedia".
- Nilai yang diawali "ISI:" dianggap belum diganti; seed_data akan memperingatkan.
- Jangan pakai nomor HP pribadi, alamat rumah, NIK, foto siswa yang wajahnya
  jelas tanpa izin tertulis, atau data pribadi lain.
- Nama file gambar = file di folder konten/seed/gambar/ (kosongkan jika tidak ada).
- Tanggal: "YYYY-MM-DD HH:MM" (zona waktu Asia/Jakarta).
- Catat sumber tiap data di README repo (tabel data -> sumber -> tanggal).
"""

PROFIL = {
    "nama": "SMP Muhammadiyah 3 Sukolilo",
    "nama_singkat": "SMP Muga Sukolilo",
    "jenis": "aum_pendidikan",  # prm | aum_pendidikan | aum_kesehatan | aum_sosial | aum_ekonomi | aum_lainnya
    "induk": "PDM Kabupaten Pati",
    "tagline": "Berakhlak, Berilmu, Berteknologi Unggul - Menuju Sekolah Islami Modern dan Unggul",
    "tentang": (
        "SMP Muhammadiyah 3 Sukolilo (NPSN 20338956) merupakan lembaga pendidikan "
        "Muhammadiyah di Kecamatan Sukolilo, Kabupaten Pati, Jawa Tengah, dengan status "
        "Akreditasi B (Tahun 2024). Sekolah mengintegrasikan pembinaan karakter Islami, "
        "literasi dan kompetensi akademik, serta pemanfaatan teknologi modern melalui "
        "Program Unggulan BERMUTU."
    ),
    "sejarah": (
        "SMP Muhammadiyah 3 Sukolilo berdiri pada 21 November 1979 berdasarkan Surat "
        "Keputusan Pendirian Nomor 2007P/1.03-4/M untuk mencerdaskan kehidupan masyarakat "
        "di wilayah Kecamatan Sukolilo, Kabupaten Pati. Sejak awal berdirinya, sekolah "
        "memadukan pengembangan ilmu pengetahuan dengan pembinaan keimanan dan akhlak mulia, "
        "serta mengembangkan literasi baca-tulis Al-Qur'an, bahasa (Jawa, Arab, Inggris), "
        "kegiatan kepanduan/seni/olahraga, dan penerbitan majalah Aksaranesia."
    ),
    "visi": (
        "Terwujudnya Sekolah Islami Modern yang Bermutu dan Unggul dalam Membentuk "
        "Generasi Berakhlak Mulia, Berilmu Pengetahuan, serta Berwawasan Teknologi."
    ),
    "misi": [  # satu misi per item
        "Internalisasi Nilai-Nilai Akhlakul Karimah (Dimensi Berakhlak): Menyelenggarakan pembiasaan ibadah dan penanaman karakter islami berbasis Al-Qur'an, As-Sunnah, dan ideologi Muhammadiyah dalam seluruh aktivitas intrakurikuler maupun ekstrakurikuler guna membentuk pribadi yang berintegritas, moderat, dan peduli sosial.",
        "Peningkatan Kualitas Pembelajaran Berbasis Literasi dan Numerasi (Dimensi Berilmu): Melaksanakan proses pembelajaran aktif, inovatif, dan berpusat pada peserta didik (student-centered learning) yang mendorong kemampuan berpikir kritis (critical thinking), pemecahan masalah (problem solving), serta budaya riset ilmiah sejak dini.",
        "Akselerasi Literasi Digital dan Penguasaan Teknologi (Dimensi Berteknologi): Mengintegrasikan teknologi informasi dan komunikasi (TIK) dalam ekosistem pembelajaran, tata kelola administrasi sekolah, serta pengembangan keterampilan digital peserta didik agar siap menghadapi era transformasi digital.",
        "Pengembangan Potensi Bakat, Minat, dan Daya Saing (Dimensi Unggul): Memfasilitasi pengembangan potensi akademik dan non-akademik peserta didik melalui pembinaan intensif yang terstruktur guna meraih prestasi optimal di berbagai ajang kompetisi.",
        "Tata Kelola Sekolah Profesional dan Berkelanjutan (Dimensi Bermutu): Menerapkan sistem manajemen mutu pendidikan yang transparan, partisipatif, dan berorientasi pada peningkatan kompetensi pendidik serta tenaga kependidikan secara berkelanjutan.",
    ],
    "alamat": "Jl. K.H. Ahmad Dahlan No. 5, Ledok, Sukolilo, Kec. Sukolilo, Kabupaten Pati, Jawa Tengah 59172",
    "telepon": "",  # kontak resmi sekolah, bukan HP pribadi
    "email": "smpmuhammadiyah3sukolilo@gmail.com",
    "jam_layanan": "belum tersedia",
    "gambar_utama": "",  # mis. "hero.jpg"
    "angka_penting": [  # tepat 3 item: (label, nilai)
        ("Total Peserta Didik", "69 Siswa"),
        ("Prestasi (Jun–Des 2026)", "22 Capaian"),
        ("Terakreditasi", "B"),
    ],
}

PENGURUS = [
    {
        "nama": "Triyono, M.Pd.",
        "jabatan": "Kepala Sekolah",
        "periode": "belum tersedia",
        "foto": "kepsek.jpg",
        "urutan": 1,
    },
    {
        "nama": "Dwi Wahyu Kusmiarsih, S.Pd",
        "jabatan": "Wakil Kepala Sekolah / Guru IPA",
        "periode": "belum tersedia",
        "foto": "",
        "urutan": 2,
    },
    {
        "nama": "Merli Marlinten, S.Pd",
        "jabatan": "Waka Kesiswaan / Guru Bahasa Indonesia",
        "periode": "belum tersedia",
        "foto": "",
        "urutan": 3,
    },
]

LAYANAN = [
    {
        "nama": "Pembiasaan Sholat Dhuha, Kultum & Literasi",
        "ringkasan": "Pembiasaan pagi untuk seluruh peserta didik (Kelas 7–9) berupa Sholat Dhuha berjamaah, kultum bergilir, dan literasi membaca atau tadarus.",
        "deskripsi": (
            "Dilaksanakan rutin pada pagi hari sebelum jam pelajaran pertama dimulai untuk "
            "menumbuhkan ketaatan ibadah sunnah berjamaah, keberanian berdakwah/public speaking "
            "melalui kultum, serta kebiasaan literasi membaca buku non-pelajaran atau tadarus "
            "yang dicatat dalam jurnal harian siswa."
        ),
        "gambar": "",
        "urutan": 1,
    },
    {
        "nama": "Karya Wisata Kelas 8",
        "ringkasan": "Pembelajaran kontekstual di luar kelas (outing class) bagi peserta didik Kelas 8 dengan luaran laporan pengamatan.",
        "deskripsi": (
            "Menghubungkan teori pembelajaran dengan observasi langsung pada destinasi edukatif, "
            "pusat ilmu pengetahuan, maupun situs bersejarah, lalu mendokumentasikan data lapangan "
            "menjadi produk laporan kreatif."
        ),
        "gambar": "",
        "urutan": 2,
    },
    {
        "nama": "Best Practice Kelas 9",
        "ringkasan": "Penyusunan dan presentasi karya tulis atau proyek terapan bagi peserta didik Kelas 9.",
        "deskripsi": (
            "Melatih riset sederhana dan komunikasi ilmiah siswa tingkat akhir melalui penyusunan "
            "karya tulis atau proyek inovasi yang merefleksikan praktik baik selama belajar di "
            "sekolah dan dipresentasikan di hadapan dewan penguji."
        ),
        "gambar": "",
        "urutan": 3,
    },
    {
        "nama": "LCT (Literacy Competency Test)",
        "ringkasan": "Evaluasi berkala berbasis komputer untuk memetakan literasi membaca, numerasi, dan daya nalar kritis.",
        "deskripsi": (
            "Instrumen evaluasi berbasis teknologi untuk mengukur pemahaman bacaan, analisis "
            "informasi, dan kemampuan bernalar kritis peserta didik agar hasilnya dapat "
            "ditindaklanjuti secara cepat dalam pembelajaran."
        ),
        "gambar": "",
        "urutan": 4,
    },
    {
        "nama": "Purnawiyata",
        "ringkasan": "Prosesi pelepasan peserta didik Kelas 9 dan pemberian apresiasi kelulusan serta prestasi.",
        "deskripsi": (
            "Agenda puncak bagi peserta didik Kelas 9 yang telah menuntaskan pembelajaran dan "
            "evaluasi akhir, sekaligus momentum penghargaan bagi lulusan berprestasi akademik "
            "maupun non-akademik."
        ),
        "gambar": "",
        "urutan": 5,
    },
    {
        "nama": "MUGAFEST (Milad SMP Muga Sukolilo)",
        "ringkasan": "Peringatan Milad sekolah setiap 21 November melalui pentas seni Islami, lomba, pameran teknologi, dan kegiatan sosial.",
        "deskripsi": (
            "Agenda tahunan memperingati hari lahir SMP Muga Sukolilo setiap tanggal 21 November "
            "yang melibatkan warga sekolah dan pihak eksternal melalui gelar karya, kompetisi bakat "
            "dan literasi, syiar Islami, unjuk kreasi teknologi, serta kegiatan sosial."
        ),
        "gambar": "",
        "urutan": 6,
    },
]

BERITA = [
    {
        "judul": "Placeholder Berita 1: Kegiatan Sekolah SMP Muhammadiyah 3 Sukolilo",
        "ringkasan": "Placeholder ringkasan berita 1 untuk keperluan awal seed data.",
        "isi": "Placeholder isi berita lengkap 1 yang akan diisi dengan publikasi resmi sekolah.",
        "gambar_sampul": "",
        "tanggal_terbit": "2026-12-05 08:00",
        "status": "terbit",
    },
    {
        "judul": "Placeholder Berita 2: Prestasi & Kejuaraan Siswa",
        "ringkasan": "Placeholder ringkasan berita 2 untuk keperluan awal seed data.",
        "isi": "Placeholder isi berita lengkap 2 yang akan diisi dengan publikasi resmi sekolah.",
        "gambar_sampul": "",
        "tanggal_terbit": "2026-12-04 08:00",
        "status": "terbit",
    },
    {
        "judul": "Placeholder Berita 3: Pembiasaan & Program Unggulan BERMUTU",
        "ringkasan": "Placeholder ringkasan berita 3 untuk keperluan awal seed data.",
        "isi": "Placeholder isi berita lengkap 3 yang akan diisi dengan publikasi resmi sekolah.",
        "gambar_sampul": "",
        "tanggal_terbit": "2026-12-03 08:00",
        "status": "terbit",
    },
    {
        "judul": "Placeholder Berita 4: Literasi, Karya & Ekstrakurikuler",
        "ringkasan": "Placeholder ringkasan berita 4 untuk keperluan awal seed data.",
        "isi": "Placeholder isi berita lengkap 4 yang akan diisi dengan publikasi resmi sekolah.",
        "gambar_sampul": "",
        "tanggal_terbit": "2026-12-02 08:00",
        "status": "terbit",
    },
    {
        "judul": "Placeholder Berita 5: Pengumuman & Informasi Akademik",
        "ringkasan": "Placeholder ringkasan berita 5 untuk keperluan awal seed data.",
        "isi": "Placeholder isi berita lengkap 5 yang akan diisi dengan publikasi resmi sekolah.",
        "gambar_sampul": "",
        "tanggal_terbit": "2026-12-01 08:00",
        "status": "terbit",
    },
    {
        "judul": "Placeholder Berita 6: Kolaborasi Warga Sekolah & Komunitas",
        "ringkasan": "Placeholder ringkasan berita 6 untuk keperluan awal seed data.",
        "isi": "Placeholder isi berita lengkap 6 yang akan diisi dengan publikasi resmi sekolah.",
        "gambar_sampul": "",
        "tanggal_terbit": "2026-11-30 08:00",
        "status": "terbit",
    },
    {
        "judul": "Placeholder Berita 7: Dokumentasi Agenda & Kegiatan Tahunan",
        "ringkasan": "Placeholder ringkasan berita 7 untuk keperluan awal seed data.",
        "isi": "Placeholder isi berita lengkap 7 yang akan diisi dengan publikasi resmi sekolah.",
        "gambar_sampul": "",
        "tanggal_terbit": "2026-11-29 08:00",
        "status": "terbit",
    },
]
AGENDA = [
    {
        "nama": "MUGAFEST (Milad SMP Muga Sukolilo)",
        "waktu_mulai": "2027-11-21 07:00",
        "tempat": "SMP Muhammadiyah 3 Sukolilo",
        "keterangan": "Peringatan Milad tahunan setiap tanggal 21 November (gelar karya, lomba, pameran inovasi teknologi, syiar Islami, dan kegiatan sosial).",
    },
]

TAUTAN = [
    {"nama": "PP Muhammadiyah", "url": "https://muhammadiyah.or.id", "urutan": 1},
    {"nama": "Email Sekolah", "url": "https://smp_muh3skl@yahoo.co.id", "urutan": 2},
    {"nama": "Instagram SMP Muhammadiyah 3 Sukolilo (@smpmuhammadiyah3sukolilo)", "url": "https://www.instagram.com/smpmuhammadiyah3sukolilo/", "urutan": 3},
]