from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated

from .models import Patient
from .serializers import PatientSerializer


# class PatientViewSet(viewsets.ModelViewSet):

#     queryset = Patient.objects.all()

#     serializer_class = PatientSerializer

#     permission_classes = [IsAuthenticated]
from rest_framework.permissions import AllowAny

class PatientViewSet(viewsets.ModelViewSet):

    queryset = Patient.objects.all()
    serializer_class = PatientSerializer

    permission_classes = [AllowAny]
    filterset_fields = [
        'gender',
        'blood_group',
        'city'
    ]

    search_fields = [
        'user__username',
        'user__email'
    ]

    ordering_fields = [
        'created_at',
        'age'
    ]
