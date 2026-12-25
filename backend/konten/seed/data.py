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

from decimal import Decimal

from konten.models import Guru, Prasarana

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
    "gambar_utama": "sekolah.jpg",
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
        "gambar": "layanan-1.jpg",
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
        "gambar": "layanan-2.jpg",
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
        "gambar": "layanan-3.jpg",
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
        "gambar": "layanan-4.jpg",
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
        "gambar": "layanan-5.jpg",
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
        "gambar": "layanan-6.jpeg",
        "urutan": 6,
    },
]

BERITA = [
    {
        "judul": "Placeholder Berita 1: Kegiatan Sekolah SMP Muhammadiyah 3 Sukolilo",
        "ringkasan": "Placeholder ringkasan berita 1 untuk keperluan awal seed data.",
        "isi": "Placeholder isi berita lengkap 1 yang akan diisi dengan publikasi resmi sekolah.",
        "gambar_sampul": "berita-1.jpg",
        "tanggal_terbit": "2026-12-05 08:00",
        "status": "terbit",
    },
    {
        "judul": "Placeholder Berita 2: Prestasi & Kejuaraan Siswa",
        "ringkasan": "Placeholder ringkasan berita 2 untuk keperluan awal seed data.",
        "isi": "Placeholder isi berita lengkap 2 yang akan diisi dengan publikasi resmi sekolah.",
        "gambar_sampul": "berita-2.jpg",
        "tanggal_terbit": "2026-12-04 08:00",
        "status": "terbit",
    },
    {
        "judul": "Placeholder Berita 3: Pembiasaan & Program Unggulan BERMUTU",
        "ringkasan": "Placeholder ringkasan berita 3 untuk keperluan awal seed data.",
        "isi": "Placeholder isi berita lengkap 3 yang akan diisi dengan publikasi resmi sekolah.",
        "gambar_sampul": "berita-3.jpg",
        "tanggal_terbit": "2026-12-03 08:00",
        "status": "terbit",
    },
    {
        "judul": "Placeholder Berita 4: Literasi, Karya & Ekstrakurikuler",
        "ringkasan": "Placeholder ringkasan berita 4 untuk keperluan awal seed data.",
        "isi": "Placeholder isi berita lengkap 4 yang akan diisi dengan publikasi resmi sekolah.",
        "gambar_sampul": "berita-4.jpg",
        "tanggal_terbit": "2026-12-02 08:00",
        "status": "terbit",
    },
    {
        "judul": "Placeholder Berita 5: Pengumuman & Informasi Akademik",
        "ringkasan": "Placeholder ringkasan berita 5 untuk keperluan awal seed data.",
        "isi": "Placeholder isi berita lengkap 5 yang akan diisi dengan publikasi resmi sekolah.",
        "gambar_sampul": "berita-5.jpg",
        "tanggal_terbit": "2026-12-01 08:00",
        "status": "terbit",
    },
    {
        "judul": "Placeholder Berita 6: Kolaborasi Warga Sekolah & Komunitas",
        "ringkasan": "Placeholder ringkasan berita 6 untuk keperluan awal seed data.",
        "isi": "Placeholder isi berita lengkap 6 yang akan diisi dengan publikasi resmi sekolah.",
        "gambar_sampul": "berita-6.jpg",
        "tanggal_terbit": "2026-11-30 08:00",
        "status": "terbit",
    },
    {
        "judul": "Placeholder Berita 7: Dokumentasi Agenda & Kegiatan Tahunan",
        "ringkasan": "Placeholder ringkasan berita 7 untuk keperluan awal seed data.",
        "isi": "Placeholder isi berita lengkap 7 yang akan diisi dengan publikasi resmi sekolah.",
        "gambar_sampul": "berita-7.jpg",
        "tanggal_terbit": "2026-11-29 08:00",
        "status": "terbit",
    },
    {
            "judul": "Placeholder Berita 8: Dokumentasi Agenda & Kegiatan Tahunan",
            "ringkasan": "Placeholder ringkasan berita 8 untuk keperluan awal seed data.",
            "isi": "Placeholder isi berita lengkap 8 yang akan diisi dengan publikasi resmi sekolah.",
            "gambar_sampul": "berita-8.jpg",
            "tanggal_terbit": "2026-11-28 08:00",
            "status": "terbit",
        },
    {
            "judul": "Penjelajahan Alam Hizbul Wathan SMP Muhammadiyah 3 Sukolilo Perkuat Soliditas dan Karakter Siswa",
            "ringkasan": "Rombongan kepanduan Hizbul Wathan SMP Muhammadiyah 3 Sukolilo (MUGA) bersama guru pendamping mengikuti kegiatan jelajah alam di jalur tebing berbatu untuk melatih kemandirian, disiplin, dan kerja sama tim.",
            "isi": "SUKOLILO, PATI — Rombongan peserta didik kepanduan Hizbul Wathan (HW) SMP Muhammadiyah 3 Sukolilo (MUGA) bersama guru dan pembina pendamping mengikuti kegiatan penjelajahan alam di kawasan tebing berbatu dengan latar vegetasi hijau terbuka. Dalam foto dokumentasi, para siswa mengenakan seragam lapangan cokelat zaitun lengkap dengan hasduk hijau, ransel, serta membawa bendera regu sebagai identitas kelompok.​Kegiatan luar ruang ini menjadi bagian dari pembinaan kepanduan dan pembelajaran kontekstual sekolah untuk menumbuhkan kemandirian, keberanian, kedisiplinan, serta kekompakan antarteman di luar rutinitas kelas. Suasana alam terbuka juga mempererat kebersamaan antara peserta didik dan para pendamping.​(Catatan: Detail lokasi spesifik, tanggal kegiatan, serta nama regu atau pembina yang bertugas dapat ditambahkan langsung oleh admin sebelum dipublikasikan.)",
            "gambar_sampul": "berita-9.jpg",
            "tanggal_terbit": "2026-12-19 15:06",
            "status": "terbit",
        },
    {
            "judul": "​Upacara dan Apel Bersama di Halaman Sekolah Perkuat Kedisiplinan Siswa",
            "ringkasan": "Peserta didik berbaris tertib di lapangan sekolah untuk mengikuti upacara/apel bersama sebagai bagian dari pembinaan karakter, ketertiban, dan kebersamaan warga sekolah.",
            "isi": "SUKOLILO, PATI — Ratusan peserta didik memadati halaman sekolah untuk mengikuti kegiatan upacara dan apel bersama dengan barisan yang tertata rapi. Dalam dokumentasi kegiatan, barisan siswa tampak mengenakan beragam seragam—mulai dari seragam putih-abu/putih-biru, seragam hitam, hingga seragam khusus kegiatan/organisasi—dengan petugas baris-berbaris dan pembawa barisan di bagian depan. ​Kegiatan apel dan upacara rutin seperti ini menjadi sarana menanamkan kedisiplinan, tanggung jawab, serta kesiapan mental sebelum menjalani rangkaian agenda pendidikan di SMP Muhammadiyah 3 Sukolilo (MUGA). Selain melatih ketertiban, momentum berkumpul di lapangan juga memperkuat rasa kebersamaan antarjenjang dan warga sekolah.",
            "gambar_sampul": "berita-10.jpg",
            "tanggal_terbit": "2026-12-19 15:23",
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


# ---- Program unggulan (Layanan kategori 'unggulan') ----
PROGRAM_UNGGULAN = [
    {
        "urutan": 1,
        "gambar": "pu-1.jpg",
        "nama": "Islamic Fullday School",
        "ringkasan": (
            "Pembinaan karakter Islami, ibadah berjamaah, dan pendampingan "
            "belajar terpadu sepanjang hari sekolah."
        ),
        "deskripsi": (
            "Program unggulan yang mengintegrasikan kegiatan akademik dengan "
            "pembiasaan keislaman—termasuk sholat Dhuha, Dzuhur, dan Ashar "
            "serta adab harian—dalam lingkungan sekolah penuh hari."
        ),
    },
    {
        "urutan": 2,
        "gambar": "pu-2.jpg",
        "nama": "Literasi 4 Bahasa (Indonesia, Jawa, Arab & Inggris)",
        "ringkasan": (
            "Penguatan kemampuan baca, tulis, dan komunikasi aktif dalam "
            "Bahasa Indonesia, Jawa, Arab, dan Inggris."
        ),
        "deskripsi": (
            "Program literasi multibahasa untuk membekali peserta didik agar "
            "mampu berbahasa Indonesia, Jawa, Arab, dan Inggris dengan baik "
            "sesuai konteks budaya, keislaman, dan akademik."
        ),
    },
    {
        "urutan": 3,
        "gambar": "pu-3.jpg",
        "nama": "Penerapan Pembelajaran Berbasis Project",
        "ringkasan": (
            "Pembelajaran aktif melalui proyek nyata, riset sederhana, dan "
            "presentasi karya peserta didik."
        ),
        "deskripsi": (
            "Mendorong penerapan pembelajaran konseptual ke dalam proyek "
            "terapan, kolaborasi tim, serta pemecahan masalah yang terukur."
        ),
    },
    {
        "urutan": 4,
        "gambar": "pu-4.jpg",
        "nama": "Proses Pembelajaran Berbasis Aplikasi Digital (EDUMU)",
        "ringkasan": (
            "Integrasi platform digital EDUMU untuk materi, tugas, evaluasi, "
            "dan pemantauan belajar."
        ),
        "deskripsi": (
            "Memanfaatkan ekosistem aplikasi digital EDUMU guna mendukung "
            "penguasaan ilmu dan teknologi, literasi digital, serta kelancaran "
            "proses pembelajaran."
        ),
    },
]


# ---- Ekstrakurikuler (Layanan kategori 'ekstrakurikuler') ----
EKSTRAKURIKULER = [
    {
        "urutan": 1,
        "gambar": "ekstra-1.jpg",
        "nama": "Hizbul Wathan (HW)",
        "ringkasan": "Kepanduan Muhammadiyah untuk melatih kemandirian, disiplin, dan kepemimpinan.",
        "deskripsi": (
            "Kegiatan kepanduan khas Muhammadiyah yang membina ketangguhan fisik, "
            "kerja sama tim, keterampilan lapangan, serta nilai keislaman."
        ),
    },
    {
        "urutan": 2,
        "gambar": "ekstra-2.jpg",
        "nama": "Tapak Suci Putra Muhammadiyah",
        "ringkasan": "Seni bela diri Islami untuk membentuk fisik prima, adab, dan keberanian.",
        "deskripsi": (
            "Latihan bela diri berlandaskan iman dan akhlak mulia, meliputi teknik "
            "dasar, kebugaran, dan persiapan kejuaraan pelajar."
        ),
    },
    {
        "urutan": 3,
        "gambar": "ekstra-3.jpg",
        "nama": "Drumben / Marching Band",
        "ringkasan": "Pengembangan musikalitas, ritme, dan kekompakan tampil di acara sekolah.",
        "deskripsi": (
            "Membina koordinasi, pembacaan pola irama, dan kepercayaan diri siswa "
            "melalui latihan ansambel perkusi serta parade."
        ),
    },
    {
        "urutan": 4,
        "gambar": "ekstra-4.jpg",
        "nama": "Tahfidz & Qiroah",
        "ringkasan": "Pembinaan hafalan Al-Qur'an, tajwid, dan seni baca Al-Qur'an.",
        "deskripsi": (
            "Pendampingan bertahap untuk memperbaiki makhraj, menjaga murajaah, "
            "dan menyiapkan peserta didik dalam lomba tilawah maupun tahfidz."
        ),
    },
    {
        "urutan": 5,
        "gambar": "ekstra-5.jpg",
        "nama": "Seni & Kreativitas Digital",
        "ringkasan": "Eksplorasi desain, fotografi, konten edukatif, dan keterampilan multimedia.",
        "deskripsi": (
            "Ruang praktik bagi siswa untuk menuangkan ide visual, pembuatan poster, "
            "dan dokumentasi kegiatan sekolah secara bertanggung jawab."
        ),
    },
]


# ---- Guru / PTK ----
DATA_GURU = [
    {
        "urutan": 1,
        "nama": "Triyono",
        "jenis_ptk": Guru.JenisPTK.KEPALA_SEKOLAH,
        "status_kepegawaian": "GTY/PTY",
        "jenjang_prodi": "S1 · Matematika",
        "sertifikasi": "Matematika",
        "tugas_tambahan": "Kepala Sekolah",
        "mapel": "",
    },
    {
        "urutan": 2,
        "nama": "Acik Rikha Afianti",
        "jenis_ptk": Guru.JenisPTK.GURU,
        "status_kepegawaian": "Guru Honor Sekolah",
        "jenjang_prodi": "S1 · Bahasa Inggris",
        "sertifikasi": "Bahasa Inggris",
        "tugas_tambahan": "",
        "mapel": "Bahasa Inggris",
    },
    {
        "urutan": 3,
        "nama": "Dwi Wahyu Kusmiarsih",
        "jenis_ptk": Guru.JenisPTK.GURU,
        "status_kepegawaian": "GTY/PTY",
        "jenjang_prodi": "S1 · Biologi",
        "sertifikasi": "Ilmu Pengetahuan Alam (IPA)",
        "tugas_tambahan": "Wakil Kepala Sekolah",
        "mapel": "Ilmu Pengetahuan Alam (IPA)",
    },
    {
        "urutan": 4,
        "nama": "Huning Sintya Dewi Tara",
        "jenis_ptk": Guru.JenisPTK.GURU,
        "status_kepegawaian": "GTY/PTY",
        "jenjang_prodi": "S1 · Pendidikan Bahasa Inggris",
        "sertifikasi": "",
        "tugas_tambahan": "",
        "mapel": "",
    },
    {
        "urutan": 5,
        "nama": "Lanang Gagah Pidhekso Nata Tama",
        "jenis_ptk": Guru.JenisPTK.GURU,
        "status_kepegawaian": "GTY/PTY",
        "jenjang_prodi": "S1 · Bimbingan dan Konseling",
        "sertifikasi": "",
        "tugas_tambahan": "",
        "mapel": "Bimbingan dan Konseling/Konselor (BP/BK)",
    },
    {
        "urutan": 6,
        "nama": "Merli Marlinten",
        "jenis_ptk": Guru.JenisPTK.GURU,
        "status_kepegawaian": "GTY/PTY",
        "jenjang_prodi": "S1 · Pendidikan Bahasa dan Sastra Indonesia",
        "sertifikasi": "",
        "tugas_tambahan": "",
        "mapel": "Bahasa Indonesia",
    },
    {
        "urutan": 7,
        "nama": "Riana Martiyani",
        "jenis_ptk": Guru.JenisPTK.GURU,
        "status_kepegawaian": "GTY/PTY",
        "jenjang_prodi": "S1 · Pendidikan Matematika",
        "sertifikasi": "",
        "tugas_tambahan": "",
        "mapel": "",
    },
    {
        "urutan": 8,
        "nama": "SRI HARYATI",
        "jenis_ptk": Guru.JenisPTK.GURU,
        "status_kepegawaian": "GTY/PTY",
        "jenjang_prodi": "S1 · Pendidikan Kewarganegaraan (PKn)",
        "sertifikasi": "Ilmu Pengetahuan Sosial (IPS)",
        "tugas_tambahan": "Kepala Perpustakaan",
        "mapel": "Ilmu Pengetahuan Sosial (IPS)",
    },
    {
        "urutan": 9,
        "nama": "Sri Puah Agrusini",
        "jenis_ptk": Guru.JenisPTK.GURU,
        "status_kepegawaian": "GTY/PTY",
        "jenjang_prodi": "S1 · Pendidikan Pancasila dan Kewarganegaraan",
        "sertifikasi": "",
        "tugas_tambahan": "",
        "mapel": "Pendidikan Pancasila",
    },
    {
        "urutan": 10,
        "nama": "Sarah Kurniawati",
        "jenis_ptk": Guru.JenisPTK.TENAGA_KEPENDIDIKAN,
        "status_kepegawaian": "GTY/PTY",
        "jenjang_prodi": "SMA/sederajat · Lainnya",
        "sertifikasi": "",
        "tugas_tambahan": "Bendahara BOS/BOP",
        "mapel": "",
    },
    {
        "urutan": 11,
        "nama": "Sulistiyowati",
        "jenis_ptk": Guru.JenisPTK.TENAGA_KEPENDIDIKAN,
        "status_kepegawaian": "GTY/PTY",
        "jenjang_prodi": "SMA/sederajat · Lainnya",
        "sertifikasi": "",
        "tugas_tambahan": "",
        "mapel": "",
    },
    {
        "urutan": 12,
        "nama": "Suparman",
        "jenis_ptk": Guru.JenisPTK.TENAGA_KEPENDIDIKAN,
        "status_kepegawaian": "GTY/PTY",
        "jenjang_prodi": "Paket C · Lainnya",
        "sertifikasi": "",
        "tugas_tambahan": "Penjaga Sekolah",
        "mapel": "",
    },
]


# ---- Prasarana ----
DATA_PRASARANA = [
    {
        "urutan": 1,
        "nama": "Gudang",
        "kategori": Prasarana.Kategori.ADMINISTRASI,
        "panjang_m": Decimal("7.00"),
        "lebar_m": Decimal("4.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 2,
        "nama": "Kamar Mandi/WC Guru",
        "kategori": Prasarana.Kategori.SANITASI,
        "panjang_m": Decimal("7.00"),
        "lebar_m": Decimal("3.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 3,
        "nama": "Kamar Mandi/WC Siswa",
        "kategori": Prasarana.Kategori.SANITASI,
        "panjang_m": Decimal("9.00"),
        "lebar_m": Decimal("3.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 4,
        "nama": "Ruang BP/BK",
        "kategori": Prasarana.Kategori.ADMINISTRASI,
        "panjang_m": Decimal("7.00"),
        "lebar_m": Decimal("3.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 5,
        "nama": "Ruang Guru",
        "kategori": Prasarana.Kategori.ADMINISTRASI,
        "panjang_m": Decimal("8.00"),
        "lebar_m": Decimal("7.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 6,
        "nama": "Ruang Kelas 7",
        "kategori": Prasarana.Kategori.PEMBELAJARAN,
        "panjang_m": Decimal("9.00"),
        "lebar_m": Decimal("8.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 7,
        "nama": "Ruang Kelas 8",
        "kategori": Prasarana.Kategori.PEMBELAJARAN,
        "panjang_m": Decimal("7.00"),
        "lebar_m": Decimal("7.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 8,
        "nama": "Ruang Kelas 9",
        "kategori": Prasarana.Kategori.PEMBELAJARAN,
        "panjang_m": Decimal("7.00"),
        "lebar_m": Decimal("7.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 9,
        "nama": "Ruang Kepala Sekolah",
        "kategori": Prasarana.Kategori.ADMINISTRASI,
        "panjang_m": Decimal("8.00"),
        "lebar_m": Decimal("3.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 10,
        "nama": "Ruang Lab. Bahasa",
        "kategori": Prasarana.Kategori.LAB_PERPUS,
        "panjang_m": Decimal("9.00"),
        "lebar_m": Decimal("8.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 11,
        "nama": "Ruang Lab. IPA",
        "kategori": Prasarana.Kategori.LAB_PERPUS,
        "panjang_m": Decimal("16.00"),
        "lebar_m": Decimal("8.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 12,
        "nama": "Ruang Perpustakaan",
        "kategori": Prasarana.Kategori.LAB_PERPUS,
        "panjang_m": Decimal("18.00"),
        "lebar_m": Decimal("8.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 13,
        "nama": "Ruang Serba Guna",
        "kategori": Prasarana.Kategori.ADMINISTRASI,
        "panjang_m": Decimal("16.00"),
        "lebar_m": Decimal("8.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 14,
        "nama": "Ruang Tata Usaha",
        "kategori": Prasarana.Kategori.ADMINISTRASI,
        "panjang_m": Decimal("9.00"),
        "lebar_m": Decimal("8.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 15,
        "nama": "Toilet laki-laki",
        "kategori": Prasarana.Kategori.SANITASI,
        "panjang_m": Decimal("4.50"),
        "lebar_m": Decimal("3.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
    {
        "urutan": 16,
        "nama": "Toilet Perempuan (Pendataan 0)",
        "kategori": Prasarana.Kategori.SANITASI,
        "panjang_m": None,
        "lebar_m": None,
        "kondisi": "",
        "keterangan": "Belum terisi ukuran di Dapodik (0 x 0)",
    },
    {
        "urutan": 17,
        "nama": "Toilet Perempuan",
        "kategori": Prasarana.Kategori.SANITASI,
        "panjang_m": Decimal("4.50"),
        "lebar_m": Decimal("3.00"),
        "kondisi": "Baik",
        "keterangan": "",
    },
]
