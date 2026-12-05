from datetime import datetime
from pathlib import Path

from django.core.exceptions import ValidationError
from django.core.files import File
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from django.utils import timezone

from konten.models import Agenda, Berita, Layanan, Pengurus, Profil, Tautan
from konten.seed import data

GAMBAR_DEFAULT = Path(__file__).resolve().parents[2] / "seed" / "gambar"


def tanggal(teks):
    """'2026-11-20 08:00' -> datetime sadar zona waktu (Asia/Jakarta)."""
    return timezone.make_aware(datetime.strptime(teks, "%Y-%m-%d %H:%M"))


def cari_placeholder(nilai, jejak=""):
    """Kumpulkan semua nilai teks yang masih diawali 'ISI:'."""
    if isinstance(nilai, str):
        return [jejak] if nilai.startswith("ISI:") else []
    if isinstance(nilai, dict):
        hasil = []
        for k, v in nilai.items():
            hasil += cari_placeholder(v, f"{jejak}.{k}" if jejak else k)
        return hasil
    if isinstance(nilai, (list, tuple)):
        hasil = []
        for i, v in enumerate(nilai):
            hasil += cari_placeholder(v, f"{jejak}[{i}]")
        return hasil
    return []


class Command(BaseCommand):
    help = (
        "Isi database dengan data riil dari konten/seed/data.py. "
        "Aman dijalankan berulang (tidak menggandakan data)."
    )

    def add_arguments(self, parser):
        parser.add_argument(
            "--gambar-dir", default=str(GAMBAR_DEFAULT),
            help="Folder berisi file gambar yang disebut di data.py.",
        )

    def handle(self, *args, **opsi):
        self.gambar_dir = Path(opsi["gambar_dir"])
        self.peringatan_gambar = 0

        sisa = cari_placeholder(
            {"PROFIL": data.PROFIL, "PENGURUS": data.PENGURUS, "LAYANAN": data.LAYANAN,
             "BERITA": data.BERITA, "AGENDA": data.AGENDA, "TAUTAN": data.TAUTAN}
        )

        with transaction.atomic():  # gagal di tengah -> tidak ada data setengah jadi
            self.seed_profil()
            self.seed_daftar("pengurus", Pengurus, data.PENGURUS, ("nama", "jabatan", "periode"), "foto")
            self.seed_daftar("layanan", Layanan, data.LAYANAN, ("nama",), "gambar")
            self.seed_berita()
            self.seed_agenda()
            self.seed_daftar("tautan", Tautan, data.TAUTAN, ("url",), None)

        if self.peringatan_gambar:
            self.stdout.write(self.style.WARNING(f"{self.peringatan_gambar} file gambar tidak ditemukan di {self.gambar_dir}"))
        if sisa:
            self.stdout.write(self.style.WARNING(
                f"{len(sisa)} nilai masih berawalan 'ISI:' (belum diganti), mis.: {', '.join(sisa[:3])}"
            ))
        self.stdout.write(self.style.SUCCESS("seed_data selesai."))

    # ---- pembantu ----

    def validasi(self, Model, nilai, label):
        try:
            Model(**nilai).full_clean(exclude=["slug"])
        except ValidationError as e:
            raise CommandError(f"Data {label} tidak valid: {e.message_dict}")

    def pasang_gambar(self, obj, nama_field, nama_file):
        """Unggah gambar hanya jika field masih kosong (rerun tidak menggandakan file)."""
        if not nama_file or getattr(obj, nama_field):
            return
        path = self.gambar_dir / nama_file
        if not path.is_file():
            self.peringatan_gambar += 1
            self.stdout.write(self.style.WARNING(f"  gambar tidak ada: {path}"))
            return
        with path.open("rb") as f:
            getattr(obj, nama_field).save(path.name, File(f), save=True)

    def laporan(self, nama, dibuat, diubah):
        self.stdout.write(f"{nama}: {dibuat} baru, {diubah} diperbarui")

    # ---- per model ----

    def seed_profil(self):
        p = dict(data.PROFIL)
        gambar = p.pop("gambar_utama", "")
        angka = p.pop("angka_penting")
        if len(angka) != 3:
            raise CommandError("PROFIL.angka_penting harus tepat 3 item.")
        p["misi"] = "\n".join(p["misi"])
        for i, (label, nilai) in enumerate(angka, start=1):
            p[f"angka{i}_label"], p[f"angka{i}_nilai"] = label, nilai
        self.validasi(Profil, p, "PROFIL")

        obj, dibuat = Profil.objects.update_or_create(pk=1, defaults=p)
        self.pasang_gambar(obj, "gambar_utama", gambar)
        self.laporan("profil", int(dibuat), int(not dibuat))

    def seed_daftar(self, nama, Model, daftar, kunci, field_gambar):
        dibuat = diubah = 0
        for item in daftar:
            item = dict(item)
            gambar = item.pop(field_gambar, "") if field_gambar else ""
            self.validasi(Model, item, f"{nama} {item}")
            cari = {k: item[k] for k in kunci}
            isi = {k: v for k, v in item.items() if k not in kunci}
            obj, baru = Model.objects.update_or_create(**cari, defaults=isi)
            if field_gambar:
                self.pasang_gambar(obj, field_gambar, gambar)
            dibuat += baru
            diubah += not baru
        self.laporan(nama, dibuat, diubah)

    def seed_berita(self):
        dibuat = diubah = 0
        for item in data.BERITA:
            item = dict(item)
            gambar = item.pop("gambar_sampul", "")
            item["tanggal_terbit"] = tanggal(item["tanggal_terbit"])
            self.validasi(Berita, item, f"berita '{item['judul']}'")
            judul = item.pop("judul")
            obj, baru = Berita.objects.update_or_create(judul=judul, defaults=item)
            self.pasang_gambar(obj, "gambar_sampul", gambar)
            dibuat += baru
            diubah += not baru
        self.laporan("berita", dibuat, diubah)

    def seed_agenda(self):
        dibuat = diubah = 0
        for item in data.AGENDA:
            item = dict(item)
            item["waktu_mulai"] = tanggal(item["waktu_mulai"])
            self.validasi(Agenda, item, f"agenda '{item['nama']}'")
            nama, waktu = item.pop("nama"), item.pop("waktu_mulai")
            obj, baru = Agenda.objects.update_or_create(nama=nama, waktu_mulai=waktu, defaults=item)
            dibuat += baru
            diubah += not baru
        self.laporan("agenda", dibuat, diubah)