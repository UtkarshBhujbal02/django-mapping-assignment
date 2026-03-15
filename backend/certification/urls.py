from django.urls import path
from .views import CertificationListCreateAPIView, CertificationDetailAPIView

urlpatterns = [
    path('api/certifications/', CertificationListCreateAPIView.as_view(), name='certification-list-create'),
    path('api/certifications/<int:pk>/', CertificationDetailAPIView.as_view(), name='certification-detail'),
]
