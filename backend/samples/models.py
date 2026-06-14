from django.db import models

from bookings.models import Booking


class Sample(models.Model):

    SAMPLE_STATUS = (
        ('COLLECTED', 'Collected'),
        ('RECEIVED', 'Received'),
        ('TESTING', 'Testing'),
        ('COMPLETED', 'Completed'),
    )

    booking = models.OneToOneField(
        Booking,
        on_delete=models.CASCADE,
        related_name='sample'
    )

    sample_id = models.CharField(
        max_length=50,
        unique=True
    )

    sample_type = models.CharField(
        max_length=100
    )

    collected_by = models.CharField(
        max_length=100
    )

    collection_date = models.DateTimeField()

    status = models.CharField(
        max_length=20,
        choices=SAMPLE_STATUS,
        default='COLLECTED'
    )

    remarks = models.TextField(
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def __str__(self):
        return self.sample_id