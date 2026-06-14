from django.shortcuts import render

from datetime import date

from django.db.models import Sum

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from patients.models import Patient
from bookings.models import Booking
from samples.models import Sample
from reports.models import Report
class AdminDashboardAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        total_patients = Patient.objects.count()

        total_bookings = Booking.objects.count()

        total_samples = Sample.objects.count()

        total_reports = Report.objects.count()

        total_revenue = Booking.objects.aggregate(
            total=Sum('total_amount')
        )['total'] or 0

        return Response({

            "total_patients": total_patients,

            "total_bookings": total_bookings,

            "total_samples": total_samples,

            "total_reports": total_reports,

            "total_revenue": total_revenue

        })
class LaboratoryDashboardAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        collected = Sample.objects.filter(
            status='COLLECTED'
        ).count()

        received = Sample.objects.filter(
            status='RECEIVED'
        ).count()

        testing = Sample.objects.filter(
            status='TESTING'
        ).count()

        completed = Sample.objects.filter(
            status='COMPLETED'
        ).count()

        return Response({

            "collected": collected,

            "received": received,

            "testing": testing,

            "completed": completed

        })
class BookingAnalyticsAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        booked = Booking.objects.filter(
            status='BOOKED'
        ).count()

        confirmed = Booking.objects.filter(
            status='CONFIRMED'
        ).count()

        processing = Booking.objects.filter(
            status='PROCESSING'
        ).count()

        completed = Booking.objects.filter(
            status='COMPLETED'
        ).count()

        cancelled = Booking.objects.filter(
            status='CANCELLED'
        ).count()

        return Response({

            "booked": booked,

            "confirmed": confirmed,

            "processing": processing,

            "completed": completed,

            "cancelled": cancelled

        })
class TodayStatisticsAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        today = date.today()

        today_bookings = Booking.objects.filter(
            booking_date=today
        ).count()

        today_reports = Report.objects.filter(
            created_at__date=today
        ).count()

        return Response({

            "today_bookings": today_bookings,

            "today_reports": today_reports

        })
class RevenueAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        revenue = Booking.objects.filter(
            status='COMPLETED'
        ).aggregate(
            total=Sum('total_amount')
        )['total'] or 0

        return Response({

            "revenue": revenue

        })
class PatientDashboardAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        patient = request.user.patient_profile

        bookings = patient.bookings.count()

        completed = patient.bookings.filter(
            status='COMPLETED'
        ).count()

        pending = patient.bookings.exclude(
            status='COMPLETED'
        ).count()

        return Response({

            "total_bookings": bookings,

            "completed": completed,

            "pending": pending

        })