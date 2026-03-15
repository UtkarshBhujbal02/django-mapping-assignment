from django.urls import path
from .views import CourseListCreateAPIView, CourseDetailAPIView

urlpatterns = [
    path('api/courses/', CourseListCreateAPIView.as_view(), name='course-list-create'),
    path('api/courses/<int:pk>/', CourseDetailAPIView.as_view(), name='course-detail'),
]
