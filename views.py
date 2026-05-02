from rest_framework import viewsets, generics, permissions
from rest_framework.exceptions import PermissionDenied
from django.contrib.auth.models import User
from .models import Application
from .serializers import ApplicationSerializer, RegisterSerializer


class ApplicationViewSet(viewsets.ModelViewSet):
    serializer_class = ApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if self.request.user.is_staff:
            return Application.objects.all().order_by('-created_at')
        return Application.objects.filter(user=self.request.user).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    def perform_update(self, serializer):
        if not self.request.user.is_staff:
            old_application = self.get_object()

            if serializer.validated_data.get('status') and serializer.validated_data.get('status') != old_application.status:
                raise PermissionDenied("Статусты тек әкімші өзгерте алады.")

        serializer.save()


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]