from io import BytesIO

from reportlab.pdfgen import canvas


def generate_report_pdf(report):

    buffer = BytesIO()

    pdf = canvas.Canvas(buffer)

    pdf.drawString(
        100,
        800,
        "Diagnostic Laboratory Report"
    )

    pdf.drawString(
        100,
        770,
        f"Patient: {report.booking.patient.user.username}"
    )

    pdf.drawString(
        100,
        750,
        f"Doctor: {report.doctor_name}"
    )

    y = 700

    for result in report.results.all():

        pdf.drawString(
            100,
            y,
            f"{result.parameter_name}: "
            f"{result.result_value} "
            f"{result.unit}"
        )

        y -= 25

    pdf.save()

    buffer.seek(0)

    return buffer