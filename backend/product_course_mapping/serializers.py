from rest_framework import serializers
from .models import ProductCourseMapping

class ProductCourseMappingSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductCourseMapping
        fields = '__all__'

    def validate(self, attrs):
        product = attrs.get('product') or getattr(self.instance, 'product', None)
        primary = attrs.get('primary_mapping', getattr(self.instance, 'primary_mapping', False))

        if primary and product:
            qs = ProductCourseMapping.objects.filter(product=product, primary_mapping=True)
            if self.instance:
                qs = qs.exclude(pk=self.instance.pk)
            if qs.exists():
                raise serializers.ValidationError("This product already has a primary course mapping.")
        return attrs
