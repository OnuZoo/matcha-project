from pathlib import Path

from django.conf import settings
from django.core.files.storage import FileSystemStorage
from django.db import models
from django.utils import timezone
from django.utils.text import slugify

SEED_GAMBAR_DIR = Path(settings.BASE_DIR) / "konten" / "seed" / "gambar"

seed_gambar_storage = FileSystemStorage(
    location=SEED_GAMBAR_DIR,
    base_url="/media/",
)


def buat_slug_unik(instance, sumber, panjang=120):
    """Slug dari teks; kalau sudah dipakai tambahkan -2, -3, dst."""
    dasar = slugify(sumber)[:panjang] or "item"
    slug, n = dasar, 2
    Model = instance.__class__
    while Model._default_manager.filter(slug=slug).exclude(pk=instance.pk).exists():
        akhiran = f"-{n}"
        slug = dasar[: panjang - len(akhiran)] + akhiran
        n += 1
    return slug


class Profil(models.Model):
    class Jenis(models.TextChoices):
        PRM = "prm", "PRM"
        AUM_PENDIDIKAN = "aum_pendidikan", "AUM Pendidikan"
        AUM_KESEHATAN = "aum_kesehatan", "AUM Kesehatan"
        AUM_SOSIAL = "aum_sosial", "AUM Sosial"
        AUM_EKONOMI = "aum_ekonomi", "AUM Ekonomi"
        AUM_LAINNYA = "aum_lainnya", "AUM Lainnya"

    nama = models.CharField(max_length=200)
    nama_singkat = models.CharField(max_length=50)
    jenis = models.CharField(max_length=20, choices=Jenis.choices)
    induk = models.CharField("organisasi induk", max_length=200)
    tagline = models.CharField(max_length=250, blank=True)
    tentang = models.TextField()
    sejarah = models.TextField()
    visi = models.TextField()
    misi = models.TextField(help_text="Satu misi per baris.")
    alamat = models.TextField()
    telepon = models.CharField(max_length=30, blank=True)
    email = models.EmailField(blank=True)
    jam_layanan = models.CharField(max_length=200, blank=True)
    gambar_utama = models.ImageField(
        storage=seed_gambar_storage,
        upload_to="profil/",
        blank=True,
    )

    angka1_label = models.CharField(max_length=60)
    angka1_nilai = models.CharField(max_length=30)
    angka2_label = models.CharField(max_length=60)
    angka2_nilai = models.CharField(max_length=30)
    angka3_label = models.CharField(max_length=60)
    angka3_nilai = models.CharField(max_length=30)

    class Meta:
        verbose_name = "profil"
        verbose_name_plural = "profil"

    def __str__(self):
        return self.nama

    def save(self, *args, **kwargs):
        self.pk = 1  # hanya boleh satu baris
        super().save(*args, **kwargs)

    @property
    def daftar_misi(self):
        return [b.strip() for b in self.misi.splitlines() if b.strip()]

    @property
    def angka_penting(self):
        return [
            {"label": self.angka1_label, "nilai": self.angka1_nilai},
            {"label": self.angka2_label, "nilai": self.angka2_nilai},
            {"label": self.angka3_label, "nilai": self.angka3_nilai},
        ]


class Pengurus(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=150)
    periode = models.CharField(max_length=20, help_text="Mis. 2022–2027")
    foto = models.ImageField(
        storage=seed_gambar_storage,
        upload_to="pengurus/",
        blank=True,
    )
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name_plural = "pengurus"

    def __str__(self):
        return f"{self.nama} ({self.jabatan})"


class Guru(models.Model):
    class JenisPTK(models.TextChoices):
        GURU = "guru", "Guru"
        TENAGA_KEPENDIDIKAN = "tendik", "Tenaga Kependidikan"
        KEPALA_SEKOLAH = "kepsek", "Kepala Sekolah"

    nama = models.CharField(max_length=150)
    jenis_ptk = models.CharField(
        "jenis PTK",
        max_length=20,
        choices=JenisPTK.choices,
        default=JenisPTK.GURU,
    )
    status_kepegawaian = models.CharField(
        max_length=60,
        default="GTY/PTY",
        help_text="Mis. GTY/PTY atau Guru Honor Sekolah",
    )
    jenjang_prodi = models.CharField("jenjang / prodi", max_length=150, blank=True)
    sertifikasi = models.CharField(max_length=120, blank=True)
    tugas_tambahan = models.CharField(max_length=150, blank=True)
    mapel = models.CharField("mata pelajaran", max_length=150, blank=True)
    foto = models.ImageField(
        storage=seed_gambar_storage,
        upload_to="guru/",
        blank=True,
    )
    urutan = models.PositiveIntegerField(default=0)
    aktif = models.BooleanField(default=True)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name = "guru / PTK"
        verbose_name_plural = "guru / PTK"

    def __str__(self):
        return self.nama


class Layanan(models.Model):
    class Kategori(models.TextChoices):
        UNGGULAN = "unggulan", "Program Unggulan"
        BERMUTU = "bermutu", "Program BERMUTU"
        KOMPETENSI = "kompetensi", "Capaian Kompetensi"
        EKSTRAKURIKULER = "ekstrakurikuler", "Ekstrakurikuler"

    nama = models.CharField(max_length=150)
    slug = models.SlugField(max_length=120, unique=True, blank=True)
    kategori = models.CharField(
        max_length=24,
        choices=Kategori.choices,
        default=Kategori.UNGGULAN,
        db_index=True,
    )
    ringkasan = models.CharField(max_length=300)
    deskripsi = models.TextField()
    gambar = models.ImageField(
        storage=seed_gambar_storage,
        upload_to="layanan/",
        blank=True,
    )
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name = "layanan/program"
        verbose_name_plural = "layanan/program"

    def __str__(self):
        return self.nama

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = buat_slug_unik(self, self.nama)
        super().save(*args, **kwargs)


class ProgramUnggulan(Layanan):
    class Meta:
        proxy = True
        verbose_name = "program unggulan"
        verbose_name_plural = "program unggulan"


class Ekstrakurikuler(Layanan):
    class Meta:
        proxy = True
        verbose_name = "ekstrakurikuler"
        verbose_name_plural = "ekstrakurikuler"


class BeritaQuerySet(models.QuerySet):
    def terbit(self):
        """Hanya yang berstatus terbit DAN tanggalnya sudah lewat."""
        return self.filter(status="terbit", tanggal_terbit__lte=timezone.now())


class Berita(models.Model):
    class Status(models.TextChoices):
        DRAF = "draf", "Draf"
        TERBIT = "terbit", "Terbit"

    judul = models.CharField(max_length=200)
    slug = models.SlugField(max_length=120, unique=True, blank=True)
    ringkasan = models.CharField(max_length=300)
    isi = models.TextField()
    gambar_sampul = models.ImageField(
        storage=seed_gambar_storage,
        upload_to="berita/",
        blank=True,
    )
    tanggal_terbit = models.DateTimeField(default=timezone.now)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.DRAF)

    objects = BeritaQuerySet.as_manager()

    class Meta:
        ordering = ["-tanggal_terbit"]
        verbose_name_plural = "berita"

    def __str__(self):
        return self.judul

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = buat_slug_unik(self, self.judul)
        super().save(*args, **kwargs)


class AgendaQuerySet(models.QuerySet):
    def akan_datang(self):
        return self.filter(waktu_mulai__gte=timezone.now()).order_by("waktu_mulai")

    def selesai(self):
        return self.filter(waktu_mulai__lt=timezone.now()).order_by("-waktu_mulai")


class Agenda(models.Model):
    nama = models.CharField("nama kegiatan", max_length=200)
    waktu_mulai = models.DateTimeField()
    tempat = models.CharField(max_length=200)
    keterangan = models.TextField(blank=True)

    objects = AgendaQuerySet.as_manager()

    class Meta:
        ordering = ["-waktu_mulai"]
        verbose_name_plural = "agenda"

    def __str__(self):
        return self.nama


class Pesan(models.Model):
    nama = models.CharField(max_length=100)
    email = models.EmailField()
    subjek = models.CharField(max_length=150)
    pesan = models.TextField()
    waktu_kirim = models.DateTimeField(auto_now_add=True)
    sudah_dibaca = models.BooleanField(default=False)

    class Meta:
        ordering = ["-waktu_kirim"]
        verbose_name = "pesan masuk"
        verbose_name_plural = "pesan masuk"

    def __str__(self):
        return f"{self.subjek} — {self.nama}"


class Tautan(models.Model):
    nama = models.CharField(max_length=100)
    url = models.URLField()
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name = "tautan terkait"
        verbose_name_plural = "tautan terkait"

    def __str__(self):
        return self.nama


class Prasarana(models.Model):
    class Kategori(models.TextChoices):
        PEMBELAJARAN = "pembelajaran", "Pembelajaran"
        LAB_PERPUS = "lab_perpus", "Laboratorium & Perpustakaan"
        ADMINISTRASI = "administrasi", "Administrasi & Penunjang"
        SANITASI = "sanitasi", "Sanitasi"

    nama = models.CharField(max_length=150, unique=True)
    kategori = models.CharField(
        max_length=32,
        choices=Kategori.choices,
        default=Kategori.PEMBELAJARAN,
    )
    panjang_m = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    lebar_m = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    kondisi = models.CharField(max_length=80, blank=True)
    keterangan = models.CharField(max_length=255, blank=True)
    urutan = models.PositiveIntegerField(default=0)
    aktif = models.BooleanField(default=True)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name = "Prasarana"
        verbose_name_plural = "Prasarana"

    def __str__(self):
        return self.nama
