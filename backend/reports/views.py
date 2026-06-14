from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.http import FileResponse
from django.core.mail import send_mail
from rest_framework.decorators import action

from .models import Report
from .serializers import ReportSerializer, ReportCreateSerializer
from .pdf import generate_report_pdf


class ReportViewSet(viewsets.ModelViewSet):
    queryset = Report.objects.all()
    serializer_class = ReportSerializer
    permission_classes = [IsAuthenticated]

    def create(self, request, *args, **kwargs):
        serializer = ReportCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        report = serializer.save()

        send_mail(
            subject='Lab Report Ready',
            message='Your report is now available.',
            from_email='yourgmail@gmail.com',
            recipient_list=[report.booking.patient.user.email],
            fail_silently=False,
        )

        return Response(
            ReportSerializer(report).data,
            status=status.HTTP_201_CREATED,
        )

    @action(detail=True, methods=['get'])
    def download(self, request, pk=None):
        report = self.get_object()
        pdf = generate_report_pdf(report)
        return FileResponse(
            pdf,
            as_attachment=True,
            filename=f"report_{report.id}.pdf",
        )