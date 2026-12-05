from rest_framework.permissions import BasePermission


class IsStaffUser(BasePermission):
    """Hanya pengguna login dengan is_staff=True.

    Tanpa token  -> 401 (JWTAuthentication menyediakan header WWW-Authenticate)
    Token non-staf -> 403
    """

    message = "Hanya staf yang boleh mengakses."

    def has_permission(self, request, view):
        user = request.user
        return bool(user and user.is_authenticated and user.is_staff)