from rest_framework import serializers
from .models import TestCategory, LabTest


class TestCategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = TestCategory
        fields = '__all__'


class LabTestSerializer(serializers.ModelSerializer):

    category_name = serializers.CharField(
        source='category.name',
        read_only=True
    )

    class Meta:
        model = LabTest

        fields = [
            'id',
            'category',
            'category_name',
            'name',
            'description',
            'price',
            'preparation',
            'active',
            'created_at',
            'updated_at'
        ]