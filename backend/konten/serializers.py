from rest_framework import serializers

from .models import Agenda, Berita, Guru, Layanan, Pengurus, Pesan, Prasarana, Profil, Tautan

BATAS_GAMBAR = 4 * 1024 * 1024  # 4 MB (batas request Vercel 4,5 MB)


class ProfilSerializer(serializers.ModelSerializer):
    misi = serializers.ListField(source="daftar_misi", child=serializers.CharField(), read_only=True)
    angka_penting = serializers.ListField(read_only=True)

    class Meta:
        model = Profil
        fields = [
            "nama",
            "nama_singkat",
            "jenis",
            "induk",
            "tagline",
            "tentang",
            "sejarah",
            "visi",
            "misi",
            "alamat",
            "telepon",
            "email",
            "jam_layanan",
            "gambar_utama",
            "angka_penting",
        ]


class PengurusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pengurus
        fields = ["id", "nama", "jabatan", "periode", "foto", "urutan"]


class GuruSerializer(serializers.ModelSerializer):
    jenis_ptk_label = serializers.CharField(source="get_jenis_ptk_display", read_only=True)

    class Meta:
        model = Guru
        fields = [
            "id",
            "nama",
            "jenis_ptk",
            "jenis_ptk_label",
            "status_kepegawaian",
            "jenjang_prodi",
            "sertifikasi",
            "tugas_tambahan",
            "mapel",
            "foto",
            "urutan",
        ]


class LayananListSerializer(serializers.ModelSerializer):
    kategori_label = serializers.CharField(source="get_kategori_display", read_only=True)

    class Meta:
        model = Layanan
        fields = [
            "id",
            "nama",
            "slug",
            "kategori",
            "kategori_label",
            "ringkasan",
            "gambar",
            "urutan",
        ]


class LayananDetailSerializer(LayananListSerializer):
    class Meta(LayananListSerializer.Meta):
        fields = LayananListSerializer.Meta.fields + ["deskripsi"]


class BeritaListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Berita
        fields = ["id", "judul", "slug", "ringkasan", "gambar_sampul", "tanggal_terbit"]


class BeritaDetailSerializer(BeritaListSerializer):
    class Meta(BeritaListSerializer.Meta):
        fields = BeritaListSerializer.Meta.fields + ["isi"]


class BeritaKelolaSerializer(serializers.ModelSerializer):
    """Dashboard staf: semua field, termasuk status dan upload gambar."""

    class Meta:
        model = Berita
        fields = [
            "id",
            "judul",
            "slug",
            "ringkasan",
            "isi",
            "gambar_sampul",
            "tanggal_terbit",
            "status",
        ]
        read_only_fields = ["slug"]

    def validate_gambar_sampul(self, value):
        if value and value.size > BATAS_GAMBAR:
            raise serializers.ValidationError("Ukuran gambar maksimal 4 MB.")
        return value


class AgendaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agenda
        fields = ["id", "nama", "waktu_mulai", "tempat", "keterangan"]


class TautanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tautan
        fields = ["id", "nama", "url", "urutan"]


class PesanCreateSerializer(serializers.ModelSerializer):
    """Form kontak publik. Hanya menerima 4 field ini."""

    class Meta:
        model = Pesan
        fields = ["nama", "email", "subjek", "pesan"]

    def validate_pesan(self, value):
        value = value.strip()
        if len(value) < 20:
            raise serializers.ValidationError("Pesan minimal 20 karakter.")
        return value

    def validate_nama(self, value):
        value = value.strip()
        if len(value) < 2:
            raise serializers.ValidationError("Nama minimal 2 karakter.")
        return value


class PesanKelolaSerializer(serializers.ModelSerializer):
    """Dashboard staf: isi pesan terkunci, hanya sudah_dibaca yang boleh diubah."""

    class Meta:
        model = Pesan
        fields = ["id", "nama", "email", "subjek", "pesan", "waktu_kirim", "sudah_dibaca"]
        read_only_fields = ["nama", "email", "subjek", "pesan", "waktu_kirim"]


class PrasaranaSerializer(serializers.ModelSerializer):
    kategori_label = serializers.CharField(source="get_kategori_display", read_only=True)

    class Meta:
        model = Prasarana
        fields = [
            "id",
            "nama",
            "kategori",
            "kategori_label",
            "panjang_m",
            "lebar_m",
            "kondisi",
            "keterangan",
            "urutan",
        ]
