from django.contrib import admin

from .models import (
    Report,
    TestResult
)

admin.site.register(Report)
admin.site.register(TestResult)