from django.db import models

from bookings.models import Booking


class Report(models.Model):

    STATUS_CHOICES = (
        ('DRAFT', 'Draft'),
        ('FINALIZED', 'Finalized'),
    )

    booking = models.OneToOneField(
        Booking,
        on_delete=models.CASCADE,
        related_name='report'
    )

    technician_name = models.CharField(
        max_length=100
    )

    doctor_name = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    remarks = models.TextField(
        blank=True,
        null=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='DRAFT'
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def __str__(self):
        return f"Report #{self.id}"
    
class TestResult(models.Model):

    report = models.ForeignKey(
        Report,
        on_delete=models.CASCADE,
        related_name='results'
    )

    parameter_name = models.CharField(
        max_length=100
    )

    result_value = models.CharField(
        max_length=100
    )

    normal_range = models.CharField(
        max_length=100
    )

    unit = models.CharField(
        max_length=50,
        blank=True
    )

    def __str__(self):
        return self.parameter_name