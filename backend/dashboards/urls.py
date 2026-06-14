from django.urls import path

from .views import (
    AdminDashboardAPIView,
    LaboratoryDashboardAPIView,
    BookingAnalyticsAPIView,
    TodayStatisticsAPIView,
    RevenueAPIView,
    PatientDashboardAPIView
)

urlpatterns = [

    path(
        'dashboard/admin/',
        AdminDashboardAPIView.as_view()
    ),

    path(
        'dashboard/lab/',
        LaboratoryDashboardAPIView.as_view()
    ),

    path(
        'dashboard/bookings/',
        BookingAnalyticsAPIView.as_view()
    ),

    path(
        'dashboard/today/',
        TodayStatisticsAPIView.as_view()
    ),

    path(
        'dashboard/revenue/',
        RevenueAPIView.as_view()
    ),

    path(
        'dashboard/patient/',
        PatientDashboardAPIView.as_view()
    ),
]