from django.db import models


class ActivityLog(models.Model):

    user = models.CharField(
        max_length=100
    )

    action = models.TextField()

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):

        return self.user
# middleware.py

import logging

logger = logging.getLogger(__name__)


class RequestLogMiddleware:

    def __init__(self, get_response):

        self.get_response = get_response

    def __call__(self, request):

        response = self.get_response(request)

        if request.user.is_authenticated:

            logger.info(
                f"{request.user.username}"
                f" {request.method}"
                f" {request.path}"
            )

        return response