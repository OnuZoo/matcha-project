from django.http import Http404
from rest_framework import mixins, viewsets
from rest_framework.filters import SearchFilter
from rest_framework.generics import CreateAPIView, RetrieveAPIView
from rest_framework.pagination import PageNumberPagination
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny
from rest_framework.throttling import ScopedRateThrottle

from .models import Agenda, Berita, Guru, Layanan, Pengurus, Pesan, Prasarana, Profil, Tautan
from .permissions import IsStaffUser
from .serializers import (
    AgendaSerializer,
    BeritaDetailSerializer,
    BeritaKelolaSerializer,
    BeritaListSerializer,
    GuruSerializer,
    LayananDetailSerializer,
    LayananListSerializer,
    PengurusSerializer,
    PesanCreateSerializer,
    PesanKelolaSerializer,
    PrasaranaSerializer,
    ProfilSerializer,
    TautanSerializer,
)


class KelolaPagination(PageNumberPagination):
    """Tabel dashboard: 20 per halaman (publik berita tetap 6 dari settings)."""

    page_size = 20


# ---------- Publik (tanpa login, hanya baca) ----------


class ProfilView(RetrieveAPIView):
    """Satu objek profil, bukan list."""

    serializer_class = ProfilSerializer
    permission_classes = [AllowAny]
    authentication_classes = []

    def get_object(self):
        obj = Profil.objects.first()
        if obj is None:
            raise Http404("Profil belum diisi.")
        return obj


class PublikViewSet(viewsets.ReadOnlyModelViewSet):
    """Dasar endpoint publik: baca saja, tanpa token, tanpa pagination."""

    permission_classes = [AllowAny]
    authentication_classes = []
    pagination_class = None


class PengurusViewSet(PublikViewSet):
    queryset = Pengurus.objects.all()
    serializer_class = PengurusSerializer


class GuruViewSet(PublikViewSet):
    serializer_class = GuruSerializer

    def get_queryset(self):
        return Guru.objects.filter(aktif=True).order_by("urutan", "nama")


class PrasaranaViewSet(PublikViewSet):
    serializer_class = PrasaranaSerializer

    def get_queryset(self):
        return Prasarana.objects.filter(aktif=True).order_by("urutan", "nama")


class LayananViewSet(PublikViewSet):
    lookup_field = "slug"

    def get_queryset(self):
        qs = Layanan.objects.all().order_by("urutan", "nama")
        kategori = self.request.query_params.get("kategori")
        if kategori:
            qs = qs.filter(kategori=kategori)
        return qs

    def get_serializer_class(self):
        if self.action == "retrieve":
            return LayananDetailSerializer
        return LayananListSerializer


class TautanViewSet(PublikViewSet):
    queryset = Tautan.objects.all()
    serializer_class = TautanSerializer


class AgendaViewSet(PublikViewSet):
    serializer_class = AgendaSerializer

    def get_queryset(self):
        waktu = self.request.query_params.get("waktu")
        if waktu == "akan-datang":
            return Agenda.objects.akan_datang()
        if waktu == "selesai":
            return Agenda.objects.selesai()
        return Agenda.objects.all()


class BeritaViewSet(PublikViewSet):
    """Hanya berita terbit. Draf / tanggal masa depan -> 404. Pagination 6."""

    lookup_field = "slug"
    pagination_class = PageNumberPagination  # PAGE_SIZE=6 dari settings
    filter_backends = [SearchFilter]
    search_fields = ["judul", "isi"]

    def get_queryset(self):
        # Harus di sini, BUKAN atribut kelas: terbit() memakai waktu "sekarang"
        # dan akan membeku pada saat server start kalau dipanggil saat import.
        return Berita.objects.terbit()

    def get_serializer_class(self):
        if self.action == "retrieve":
            return BeritaDetailSerializer
        return BeritaListSerializer


class PesanCreateView(CreateAPIView):
    """Form kontak publik. Dibatasi 5 pesan/jam per IP (scope 'pesan')."""

    queryset = Pesan.objects.all()
    serializer_class = PesanCreateSerializer
    permission_classes = [AllowAny]
    authentication_classes = []  # token lama dari FE tidak boleh bikin 401
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "pesan"


# ---------- Kelola (khusus staf) ----------


class BeritaKelolaViewSet(viewsets.ModelViewSet):
    """CRUD berita termasuk draf, dengan unggah gambar (multipart)."""

    queryset = Berita.objects.all()
    serializer_class = BeritaKelolaSerializer
    permission_classes = [IsStaffUser]
    pagination_class = KelolaPagination
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    filter_backends = [SearchFilter]
    search_fields = ["judul", "isi"]


class PesanKelolaViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    viewsets.GenericViewSet,
):
    """Daftar pesan (terbaru di atas) + tandai dibaca. Tidak bisa create/hapus."""

    queryset = Pesan.objects.all()
    serializer_class = PesanKelolaSerializer
    permission_classes = [IsStaffUser]
    pagination_class = KelolaPagination
    http_method_names = ["get", "patch", "head", "options"]
