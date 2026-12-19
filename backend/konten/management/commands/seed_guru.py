from django.core.management.base import BaseCommand

from konten.models import Guru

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


class Command(BaseCommand):
    help = "Seed data 12 PTK SMP Muhammadiyah 3 Sukolilo"

    def handle(self, *args, **options):
        for item in DATA_GURU:
            Guru.objects.update_or_create(
                nama=item["nama"],
                defaults={**item, "aktif": True},
            )
        self.stdout.write(self.style.SUCCESS(f"Sinkron {len(DATA_GURU)} data Guru/PTK."))
