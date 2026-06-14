from rest_framework import serializers
from .models import Sample


class SampleSerializer(serializers.ModelSerializer):

    patient_name = serializers.CharField(
        source='booking.patient.user.username',
        read_only=True
    )

    class Meta:

        model = Sample

        fields = [
            'id',
            'booking',
            'patient_name',
            'sample_id',
            'sample_type',
            'collected_by',
            'collection_date',
            'status',
            'remarks',
            'created_at',
            'updated_at'
        ]