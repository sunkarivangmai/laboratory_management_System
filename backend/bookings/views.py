from rest_framework import viewsets
from rest_framework import status

from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import Booking

from .serializers import (
    BookingSerializer,
    BookingCreateSerializer
)


class BookingViewSet(viewsets.ModelViewSet):

    queryset = Booking.objects.all()

    serializer_class = BookingSerializer

    permission_classes = [IsAuthenticated]

    filterset_fields = [
        'status',
        'patient'
    ]

    search_fields = [
        'patient__user__username'
    ]

    ordering_fields = [
        'booking_date',
        'created_at'
    ]

    def create(self, request, *args, **kwargs):

        serializer = BookingCreateSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        booking = serializer.save()

        return Response(
            BookingSerializer(booking).data,
            status=status.HTTP_201_CREATED
        )