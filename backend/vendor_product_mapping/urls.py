from django.urls import path
from .views import VendorProductMappingListCreateAPIView, VendorProductMappingDetailAPIView

urlpatterns = [
    path('api/vendor-product-mappings/', VendorProductMappingListCreateAPIView.as_view(), name='vendor-product-mapping-list-create'),
    path('api/vendor-product-mappings/<int:pk>/', VendorProductMappingDetailAPIView.as_view(), name='vendor-product-mapping-detail'),
]
