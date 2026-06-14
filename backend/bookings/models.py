from django.db import models

from patients.models import Patient
from tests.models import LabTest


class Booking(models.Model):

    STATUS_CHOICES = (
        ('BOOKED', 'Booked'),
        ('CONFIRMED', 'Confirmed'),
        ('SAMPLE_COLLECTED', 'Sample Collected'),
        ('PROCESSING', 'Processing'),
        ('COMPLETED', 'Completed'),
        ('CANCELLED', 'Cancelled'),
    )

    patient = models.ForeignKey(
        Patient,
        on_delete=models.CASCADE,
        related_name='bookings'
    )

    booking_date = models.DateField()

    appointment_time = models.TimeField()

    status = models.CharField(
        max_length=30,
        choices=STATUS_CHOICES,
        default='BOOKED'
    )

    total_amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    notes = models.TextField(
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
        return f"Booking #{self.id}"


class BookingItem(models.Model):

    booking = models.ForeignKey(
        Booking,
        on_delete=models.CASCADE,
        related_name='items'
    )

    test = models.ForeignKey(
        LabTest,
        on_delete=models.CASCADE
    )

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    def __str__(self):
        return f"{self.booking.id} - {self.test.name}"