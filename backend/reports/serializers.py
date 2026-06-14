from rest_framework import serializers

from .models import (
    Report,
    TestResult
)


class TestResultSerializer(serializers.ModelSerializer):

    class Meta:
        model = TestResult

        fields = '__all__'


class ReportSerializer(serializers.ModelSerializer):

    results = TestResultSerializer(
        many=True,
        read_only=True
    )

    patient_name = serializers.CharField(
        source='booking.patient.user.username',
        read_only=True
    )

    class Meta:

        model = Report

        fields = [
            'id',
            'booking',
            'patient_name',
            'technician_name',
            'doctor_name',
            'remarks',
            'status',
            'results',
            'created_at'
        ]

class ReportCreateSerializer(serializers.Serializer):

    booking = serializers.IntegerField()

    technician_name = serializers.CharField()

    doctor_name = serializers.CharField()

    remarks = serializers.CharField()

    results = serializers.ListField()

    def create(self, validated_data):

        from bookings.models import Booking

        booking = Booking.objects.get(
            id=validated_data['booking']
        )

        report = Report.objects.create(
            booking=booking,
            technician_name=validated_data['technician_name'],
            doctor_name=validated_data['doctor_name'],
            remarks=validated_data['remarks']
        )

        for item in validated_data['results']:

            TestResult.objects.create(
                report=report,
                parameter_name=item['parameter_name'],
                result_value=item['result_value'],
                normal_range=item['normal_range'],
                unit=item['unit']
            )

        return report