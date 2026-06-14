from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Sample
from .serializers import SampleSerializer


class SampleViewSet(viewsets.ModelViewSet):

    queryset = Sample.objects.all()

    serializer_class = SampleSerializer

    permission_classes = [IsAuthenticated]

    filterset_fields = [
        'status',
        'sample_type'
    ]

    search_fields = [
        'sample_id'
    ]

    ordering_fields = [
        'collection_date',
        'created_at'
    ]