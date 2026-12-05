import shutil
import tempfile
from datetime import timedelta
from io import BytesIO

from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import override_settings
from django.utils import timezone
from PIL import Image
from rest_framework.test import APITestCase

from .models import Agenda, Berita, Layanan, Pengurus, Pesan, Profil, Tautan

User = get_user_model()

PESAN_VALID = {
    "nama": "Budi",
    "email": "budi@example.com",
    "subjek": "Tanya pendaftaran",
    "pesan": "Kapan pendaftaran siswa baru dibuka tahun ini?",
}


def data_profil(nama="SMP Contoh"):
    return dict(
        nama=nama, nama_singkat="SMPC", jenis="aum_pendidikan",
        induk="PCM Contoh", tentang="t", sejarah="s", visi="v",
        misi="Misi satu\nMisi dua\n\n", alamat="Jl. Contoh",
        angka1_label="Siswa aktif", angka1_nilai="420",
        angka2_label="Guru", angka2_nilai="30",
        angka3_label="Ekskul", angka3_nilai="8",
    )


def buat_profil():
    return Profil.objects.create(**data_profil())


def buat_berita(judul="Berita", status="terbit", hari=-1):
    return Berita.objects.create(
        judul=judul, ringkasan="ringkas", isi="isi berita", status=status,
        tanggal_terbit=timezone.now() + timedelta(days=hari),
    )


def gambar_png(nama="tes.png"):
    buf = BytesIO()
    Image.new("RGB", (10, 10), "green").save(buf, "PNG")
    return SimpleUploadedFile(nama, buf.getvalue(), content_type="image/png")


class ApiTestCase(APITestCase):
    def setUp(self):
        cache.clear()  # hitungan throttle tidak boleh bocor antar test

    def login_staf(self, staf=True):
        user = User.objects.create_user(
            f"user{User.objects.count()}", password="rahasia-123", is_staff=staf
        )
        res = self.client.post(
            "/api/auth/token/",
            {"username": user.username, "password": "rahasia-123"},
            format="json",
        )
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {res.data['access']}")
        return user


# ---------- 6 test wajib (README A4) ----------

class EndpointPublikTests(ApiTestCase):
    def test_semua_endpoint_publik_200(self):
        """1. Semua endpoint publik merespons 200."""
        buat_profil()
        layanan = Layanan.objects.create(nama="Ekskul", ringkasan="r", deskripsi="d")
        berita = buat_berita()
        for url in [
            "/api/profil/", "/api/pengurus/", "/api/layanan/",
            f"/api/layanan/{layanan.slug}/", "/api/berita/",
            f"/api/berita/{berita.slug}/", "/api/agenda/",
            "/api/agenda/?waktu=akan-datang", "/api/agenda/?waktu=selesai",
            "/api/tautan/", "/api/schema/", "/api/docs/",
        ]:
            with self.subTest(url=url):
                self.assertEqual(self.client.get(url).status_code, 200)


class BeritaPublikTests(ApiTestCase):
    def test_draf_dan_masa_depan_tidak_tampil(self):
        """2. Draf / berita masa depan tidak ada di list, detailnya 404."""
        tampil = buat_berita("Tampil")
        draf = buat_berita("Draf", status="draf")
        depan = buat_berita("Masa Depan", hari=3)

        res = self.client.get("/api/berita/")
        slugs = [b["slug"] for b in res.data["results"]]
        self.assertEqual(slugs, [tampil.slug])
        self.assertEqual(self.client.get(f"/api/berita/{tampil.slug}/").status_code, 200)
        self.assertEqual(self.client.get(f"/api/berita/{draf.slug}/").status_code, 404)
        self.assertEqual(self.client.get(f"/api/berita/{depan.slug}/").status_code, 404)


class PesanTests(ApiTestCase):
    def test_pesan_valid_201_dan_tersimpan(self):
        """3. POST /api/pesan/ valid -> 201 dan tersimpan."""
        res = self.client.post("/api/pesan/", PESAN_VALID, format="json")
        self.assertEqual(res.status_code, 201)
        self.assertEqual(Pesan.objects.count(), 1)
        self.assertFalse(Pesan.objects.get().sudah_dibaca)

    def test_pesan_tidak_valid_400_error_per_field(self):
        """4. POST /api/pesan/ tidak valid -> 400 dengan error per field."""
        res = self.client.post(
            "/api/pesan/",
            {"nama": "B", "email": "bukan-email", "subjek": "x", "pesan": "pendek"},
            format="json",
        )
        self.assertEqual(res.status_code, 400)
        for field in ("nama", "email", "pesan"):
            self.assertIn(field, res.data)
        self.assertEqual(Pesan.objects.count(), 0)


class KelolaTests(ApiTestCase):
    def test_kelola_tanpa_token_401(self):
        """5. /api/kelola/berita/ tanpa token -> 401."""
        self.assertEqual(self.client.get("/api/kelola/berita/").status_code, 401)
        self.assertEqual(self.client.get("/api/kelola/pesan/").status_code, 401)

    def test_staf_bisa_buat_berita_nonstaf_403(self):
        """6. Staf + token -> 201; non-staf -> 403."""
        data = {"judul": "Berita Baru", "ringkasan": "r", "isi": "i", "status": "terbit"}

        self.login_staf(staf=False)
        self.assertEqual(self.client.post("/api/kelola/berita/", data).status_code, 403)

        self.login_staf(staf=True)
        res = self.client.post("/api/kelola/berita/", data)
        self.assertEqual(res.status_code, 201)
        self.assertEqual(res.data["slug"], "berita-baru")


# ---------- Tambahan (menutup poin A4 lainnya) ----------

class TambahanTests(ApiTestCase):
    def test_throttle_pesan_429_setelah_5(self):
        for _ in range(5):
            self.assertEqual(self.client.post("/api/pesan/", PESAN_VALID, format="json").status_code, 201)
        self.assertEqual(self.client.post("/api/pesan/", PESAN_VALID, format="json").status_code, 429)

    def test_pagination_berita_6_per_halaman_dan_search(self):
        for i in range(8):
            buat_berita(f"Pengajian {i}" if i < 2 else f"Kegiatan {i}")
        res = self.client.get("/api/berita/")
        self.assertEqual(res.data["count"], 8)
        self.assertEqual(len(res.data["results"]), 6)
        self.assertEqual(self.client.get("/api/berita/?search=pengajian").data["count"], 2)
        self.assertEqual(self.client.get("/api/berita/?page=2").status_code, 200)

    def test_slug_unik_untuk_judul_kembar(self):
        a, b, c = (buat_berita("Judul Sama") for _ in range(3))
        self.assertEqual([a.slug, b.slug, c.slug], ["judul-sama", "judul-sama-2", "judul-sama-3"])

    def test_filter_agenda_waktu(self):
        Agenda.objects.create(nama="Nanti", waktu_mulai=timezone.now() + timedelta(days=2), tempat="t")
        Agenda.objects.create(nama="Dekat", waktu_mulai=timezone.now() + timedelta(days=1), tempat="t")
        Agenda.objects.create(nama="Lalu", waktu_mulai=timezone.now() - timedelta(days=1), tempat="t")
        depan = [a["nama"] for a in self.client.get("/api/agenda/?waktu=akan-datang").data]
        lalu = [a["nama"] for a in self.client.get("/api/agenda/?waktu=selesai").data]
        self.assertEqual(depan, ["Dekat", "Nanti"])  # terdekat dulu
        self.assertEqual(lalu, ["Lalu"])

    def test_profil_satu_objek_dan_misi_list(self):
        self.assertEqual(self.client.get("/api/profil/").status_code, 404)  # belum diisi
        buat_profil()
        res = self.client.get("/api/profil/")
        self.assertEqual(res.data["misi"], ["Misi satu", "Misi dua"])
        self.assertEqual(len(res.data["angka_penting"]), 3)
        self.assertIsInstance(res.data, dict)

    def test_profil_hanya_satu_baris(self):
        buat_profil()
        Profil(**data_profil("Nama Baru")).save()  # menimpa, bukan menambah
        self.assertEqual(Profil.objects.count(), 1)
        self.assertEqual(Profil.objects.get().nama, "Nama Baru")

    def test_list_publik_bukan_paginasi(self):
        Pengurus.objects.create(nama="A", jabatan="Ketua", periode="2022–2027")
        Tautan.objects.create(nama="PP", url="https://muhammadiyah.or.id")
        self.assertIsInstance(self.client.get("/api/pengurus/").data, list)
        self.assertIsInstance(self.client.get("/api/tautan/").data, list)

    def test_pesan_kelola_hanya_bisa_tandai_dibaca(self):
        pesan = Pesan.objects.create(nama="B", email="b@e.com", subjek="s", pesan="x" * 25)
        self.login_staf()
        self.assertEqual(self.client.post("/api/kelola/pesan/", PESAN_VALID, format="json").status_code, 405)
        res = self.client.patch(
            f"/api/kelola/pesan/{pesan.id}/",
            {"sudah_dibaca": True, "pesan": "diubah"}, format="json",
        )
        self.assertEqual(res.status_code, 200)
        pesan.refresh_from_db()
        self.assertTrue(pesan.sudah_dibaca)
        self.assertEqual(pesan.pesan, "x" * 25)  # isi tidak berubah

    def test_kelola_berita_lihat_draf(self):
        buat_berita("Draf", status="draf")
        self.login_staf()
        self.assertEqual(self.client.get("/api/kelola/berita/").data["count"], 1)


class UploadGambarTests(ApiTestCase):
    def setUp(self):
        super().setUp()
        self.media = tempfile.mkdtemp()
        self.override = override_settings(MEDIA_ROOT=self.media)
        self.override.enable()

    def tearDown(self):
        self.override.disable()
        shutil.rmtree(self.media, ignore_errors=True)

    def test_upload_gambar_dan_url_absolut(self):
        self.login_staf()
        res = self.client.post(
            "/api/kelola/berita/",
            {"judul": "Dengan Gambar", "ringkasan": "r", "isi": "i",
             "status": "terbit", "gambar_sampul": gambar_png()},
            format="multipart",
        )
        self.assertEqual(res.status_code, 201)
        self.client.credentials()
        sampul = self.client.get("/api/berita/").data["results"][0]["gambar_sampul"]
        self.assertTrue(sampul.startswith("http://testserver/media/berita/"))