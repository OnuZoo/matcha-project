from django.core.management.base import BaseCommand
from django.utils.text import slugify

from konten.models import Layanan

EKSTRAKURIKULER = [
    {
        "urutan": 1,
        "nama": "Hizbul Wathan (HW)",
        "ringkasan": "Kepanduan Muhammadiyah untuk melatih kemandirian, disiplin, dan kepemimpinan.",
        "deskripsi": (
            "Kegiatan kepanduan khas Muhammadiyah yang membina ketangguhan fisik, "
            "kerja sama tim, keterampilan lapangan, serta nilai keislaman."
        ),
    },
    {
        "urutan": 2,
        "nama": "Tapak Suci Putra Muhammadiyah",
        "ringkasan": "Seni bela diri Islami untuk membentuk fisik prima, adab, dan keberanian.",
        "deskripsi": (
            "Latihan bela diri berlandaskan iman dan akhlak mulia, meliputi teknik "
            "dasar, kebugaran, dan persiapan kejuaraan pelajar."
        ),
    },
    {
        "urutan": 3,
        "nama": "Drumben / Marching Band",
        "ringkasan": "Pengembangan musikalitas, ritme, dan kekompakan tampil di acara sekolah.",
        "deskripsi": (
            "Membina koordinasi, pembacaan pola irama, dan kepercayaan diri siswa "
            "melalui latihan ansambel perkusi serta parade."
        ),
    },
    {
        "urutan": 4,
        "nama": "Tahfidz & Qiroah",
        "ringkasan": "Pembinaan hafalan Al-Qur'an, tajwid, dan seni baca Al-Qur'an.",
        "deskripsi": (
            "Pendampingan bertahap untuk memperbaiki makhraj, menjaga murajaah, "
            "dan menyiapkan peserta didik dalam lomba tilawah maupun tahfidz."
        ),
    },
    {
        "urutan": 5,
        "nama": "Seni & Kreativitas Digital",
        "ringkasan": "Eksplorasi desain, fotografi, konten edukatif, dan keterampilan multimedia.",
        "deskripsi": (
            "Ruang praktik bagi siswa untuk menuangkan ide visual, pembuatan poster, "
            "dan dokumentasi kegiatan sekolah secara bertanggung jawab."
        ),
    },
]


class Command(BaseCommand):
    help = "Seed data Ekstrakurikuler ke Layanan dengan kategori='ekstrakurikuler'"

    def handle(self, *args, **options):
        for item in EKSTRAKURIKULER:
            slug_dasar = slugify(item["nama"])[:120] or "ekstrakurikuler"
            obj = Layanan.objects.filter(slug=slug_dasar).first()
            if obj is None:
                obj = Layanan(slug=slug_dasar)

            obj.nama = item["nama"]
            obj.kategori = Layanan.Kategori.EKSTRAKURIKULER
            obj.ringkasan = item["ringkasan"]
            obj.deskripsi = item["deskripsi"]
            obj.urutan = item["urutan"]
            obj.save()

        self.stdout.write(
            self.style.SUCCESS(f"Sinkron {len(EKSTRAKURIKULER)} Ekstrakurikuler.")
        )
