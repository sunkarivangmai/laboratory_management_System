from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import (
    TestCategory,
    LabTest
)

from .serializers import (
    TestCategorySerializer,
    LabTestSerializer
)


class TestCategoryViewSet(viewsets.ModelViewSet):

    queryset = TestCategory.objects.all()

    serializer_class = TestCategorySerializer

    permission_classes = [IsAuthenticated]


class LabTestViewSet(viewsets.ModelViewSet):

    queryset = LabTest.objects.all()

    serializer_class = LabTestSerializer

    permission_classes = [IsAuthenticated]

    filterset_fields = [
        'category',
        'active'
    ]

    search_fields = [
        'name'
    ]

    ordering_fields = [
        'price',
        'created_at'
    ]