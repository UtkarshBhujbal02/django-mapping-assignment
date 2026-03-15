from django.urls import path
from .views import ProductCourseMappingListCreateAPIView, ProductCourseMappingDetailAPIView

urlpatterns = [
    path('api/product-course-mappings/', ProductCourseMappingListCreateAPIView.as_view(), name='product-course-mapping-list-create'),
    path('api/product-course-mappings/<int:pk>/', ProductCourseMappingDetailAPIView.as_view(), name='product-course-mapping-detail'),
]
