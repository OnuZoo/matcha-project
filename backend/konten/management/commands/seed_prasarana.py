from decimal import Decimal

from django.core.management.base import BaseCommand

from konten.models import Prasarana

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


class Command(BaseCommand):
    help = "Seed data 17 Prasarana SMP Muhammadiyah 3 Sukolilo"

    def handle(self, *args, **options):
        for item in DATA_PRASARANA:
            Prasarana.objects.update_or_create(
                nama=item["nama"],
                defaults={**item, "aktif": True},
            )
        self.stdout.write(
            self.style.SUCCESS(f"Sinkron {len(DATA_PRASARANA)} data Prasarana.")
        )
