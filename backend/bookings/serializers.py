from rest_framework import serializers

from .models import (
    Booking,
    BookingItem
)

from tests.models import LabTest


class BookingItemSerializer(serializers.ModelSerializer):

    test_name = serializers.CharField(
        source='test.name',
        read_only=True
    )

    class Meta:

        model = BookingItem

        fields = [
            'id',
            'test',
            'test_name',
            'price'
        ]


class BookingSerializer(serializers.ModelSerializer):

    items = BookingItemSerializer(
        many=True,
        read_only=True
    )

    class Meta:

        model = Booking

        fields = [
            'id',
            'patient',
            'booking_date',
            'appointment_time',
            'status',
            'total_amount',
            'notes',
            'items',
            'created_at',
            'updated_at'
        ]


class BookingCreateSerializer(serializers.Serializer):

    patient = serializers.IntegerField()

    booking_date = serializers.DateField()

    appointment_time = serializers.TimeField()

    notes = serializers.CharField(
        required=False
    )

    tests = serializers.ListField(
        child=serializers.IntegerField()
    )

    def create(self, validated_data):

        from patients.models import Patient

        patient = Patient.objects.get(
            id=validated_data['patient']
        )

        booking = Booking.objects.create(
            patient=patient,
            booking_date=validated_data['booking_date'],
            appointment_time=validated_data['appointment_time'],
            notes=validated_data.get('notes', '')
        )

        total = 0

        for test_id in validated_data['tests']:

            test = LabTest.objects.get(
                id=test_id
            )

            BookingItem.objects.create(
                booking=booking,
                test=test,
                price=test.price
            )

            total += test.price

        booking.total_amount = total

        booking.save()

        return booking