from django.contrib import admin

from .models import (
    Agenda,
    Berita,
    Ekstrakurikuler,
    Guru,
    Layanan,
    Pengurus,
    Pesan,
    Prasarana,
    Profil,
    ProgramUnggulan,
    Tautan,
)

admin.site.site_header = "Admin Website SMP Muhammadiyah 3 Sukolilo"
admin.site.site_title = "Admin SMP Muhammadiyah 3 Sukolilo"
admin.site.index_title = "Kelola konten website"


@admin.register(Profil)
class ProfilAdmin(admin.ModelAdmin):
    list_display = ("nama", "nama_singkat", "jenis", "induk")

    def has_add_permission(self, request):
        return not Profil.objects.exists()  # sudah ada satu -> tombol tambah hilang

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(Pengurus)
class PengurusAdmin(admin.ModelAdmin):
    list_display = ("nama", "jabatan", "periode", "urutan")
    list_editable = ("urutan",)
    search_fields = ("nama", "jabatan")
    list_filter = ("periode",)


@admin.register(Guru)
class GuruAdmin(admin.ModelAdmin):
    list_display = (
        "nama",
        "jenis_ptk",
        "status_kepegawaian",
        "jenjang_prodi",
        "sertifikasi",
        "tugas_tambahan",
        "mapel",
        "urutan",
        "aktif",
    )
    list_editable = ("urutan", "aktif")
    list_filter = ("jenis_ptk", "status_kepegawaian", "aktif")
    search_fields = ("nama", "jenjang_prodi", "sertifikasi", "tugas_tambahan", "mapel")
    ordering = ("urutan", "nama")


@admin.register(Layanan)
class LayananAdmin(admin.ModelAdmin):
    list_display = ("nama", "kategori", "ringkasan", "urutan")
    list_editable = ("kategori", "urutan")
    list_filter = ("kategori",)
    search_fields = ("nama", "ringkasan")
    prepopulated_fields = {"slug": ("nama",)}
    ordering = ("kategori", "urutan", "nama")


@admin.register(ProgramUnggulan)
class ProgramUnggulanAdmin(admin.ModelAdmin):
    list_display = ("nama", "ringkasan", "urutan")
    list_editable = ("urutan",)
    search_fields = ("nama", "ringkasan")
    prepopulated_fields = {"slug": ("nama",)}
    fields = ("nama", "slug", "ringkasan", "deskripsi", "gambar", "urutan")
    ordering = ("urutan", "nama")

    def get_queryset(self, request):
        return super().get_queryset(request).filter(kategori=Layanan.Kategori.UNGGULAN)

    def save_model(self, request, obj, form, change):
        obj.kategori = Layanan.Kategori.UNGGULAN
        super().save_model(request, obj, form, change)


@admin.register(Ekstrakurikuler)
class EkstrakurikulerAdmin(admin.ModelAdmin):
    list_display = ("nama", "ringkasan", "urutan")
    list_editable = ("urutan",)
    search_fields = ("nama", "ringkasan")
    prepopulated_fields = {"slug": ("nama",)}
    fields = ("nama", "slug", "ringkasan", "deskripsi", "gambar", "urutan")
    ordering = ("urutan", "nama")

    def get_queryset(self, request):
        return super().get_queryset(request).filter(kategori=Layanan.Kategori.EKSTRAKURIKULER)

    def save_model(self, request, obj, form, change):
        obj.kategori = Layanan.Kategori.EKSTRAKURIKULER
        super().save_model(request, obj, form, change)


@admin.register(Berita)
class BeritaAdmin(admin.ModelAdmin):
    list_display = ("judul", "status", "tanggal_terbit")
    list_filter = ("status",)
    search_fields = ("judul", "isi")
    prepopulated_fields = {"slug": ("judul",)}
    date_hierarchy = "tanggal_terbit"


@admin.register(Agenda)
class AgendaAdmin(admin.ModelAdmin):
    list_display = ("nama", "waktu_mulai", "tempat")
    search_fields = ("nama", "tempat")
    date_hierarchy = "waktu_mulai"


@admin.register(Pesan)
class PesanAdmin(admin.ModelAdmin):
    list_display = ("subjek", "nama", "email", "waktu_kirim", "sudah_dibaca")
    list_filter = ("sudah_dibaca",)
    search_fields = ("nama", "email", "subjek", "pesan")
    date_hierarchy = "waktu_kirim"
    actions = ["tandai_dibaca"]

    # Baca-saja: tidak bisa tambah, tidak bisa ubah isi
    def has_add_permission(self, request):
        return False

    def get_readonly_fields(self, request, obj=None):
        return [f.name for f in self.model._meta.fields]

    @admin.action(description="Tandai sudah dibaca")
    def tandai_dibaca(self, request, queryset):
        queryset.update(sudah_dibaca=True)


@admin.register(Tautan)
class TautanAdmin(admin.ModelAdmin):
    list_display = ("nama", "url", "urutan")
    list_editable = ("urutan",)


@admin.register(Prasarana)
class PrasaranaAdmin(admin.ModelAdmin):
    list_display = ("nama", "kategori", "panjang_m", "lebar_m", "kondisi", "urutan", "aktif")
    list_editable = ("urutan", "aktif")
    list_filter = ("kategori", "aktif")
    search_fields = ("nama", "kondisi", "keterangan")
    ordering = ("urutan", "nama")
