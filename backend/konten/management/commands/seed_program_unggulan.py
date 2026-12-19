from django.core.management.base import BaseCommand
from django.utils.text import slugify

from konten.models import Layanan

PROGRAM_UNGGULAN = [
    {
        "urutan": 1,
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


class Command(BaseCommand):
    help = "Seed 4 Program Unggulan ke Layanan dengan kategori='unggulan'"

    def handle(self, *args, **options):
        for item in PROGRAM_UNGGULAN:
            slug_dasar = slugify(item["nama"])[:120] or "program-unggulan"
            obj = Layanan.objects.filter(slug=slug_dasar).first()

            if obj is None:
                obj = Layanan(slug=slug_dasar)

            obj.nama = item["nama"]
            obj.kategori = Layanan.Kategori.UNGGULAN
            obj.ringkasan = item["ringkasan"]
            obj.deskripsi = item["deskripsi"]
            obj.urutan = item["urutan"]
            obj.save()

        self.stdout.write(
            self.style.SUCCESS(f"Sinkron {len(PROGRAM_UNGGULAN)} Program Unggulan.")
        )
