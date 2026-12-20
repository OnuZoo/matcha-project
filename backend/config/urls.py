from pathlib import Path

from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from konten import views

SEED_GAMBAR_DIR = Path(settings.BASE_DIR) / "konten" / "seed" / "gambar"

router = DefaultRouter()
# publik
router.register("pengurus", views.PengurusViewSet, basename="pengurus")
router.register("guru", views.GuruViewSet, basename="guru")
router.register("prasarana", views.PrasaranaViewSet, basename="prasarana")
router.register("layanan", views.LayananViewSet, basename="layanan")
router.register("berita", views.BeritaViewSet, basename="berita")
router.register("agenda", views.AgendaViewSet, basename="agenda")
router.register("tautan", views.TautanViewSet, basename="tautan")
# staf
router.register("kelola/berita", views.BeritaKelolaViewSet, basename="kelola-berita")
router.register("kelola/pesan", views.PesanKelolaViewSet, basename="kelola-pesan")

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/profil/", views.ProfilView.as_view(), name="profil"),
    path("api/pesan/", views.PesanCreateView.as_view(), name="pesan"),
    path("api/auth/token/", TokenObtainPairView.as_view(), name="token"),
    path("api/auth/token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
    path("api/schema/", SpectacularAPIView.as_view(), name="schema"),
    path("api/docs/", SpectacularSwaggerView.as_view(url_name="schema"), name="docs"),
    path("api/", include(router.urls)),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=SEED_GAMBAR_DIR)
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
