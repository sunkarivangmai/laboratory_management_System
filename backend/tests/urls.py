from rest_framework.routers import DefaultRouter

from .views import (
    TestCategoryViewSet,
    LabTestViewSet
)

router = DefaultRouter()

router.register(
    r'categories',
    TestCategoryViewSet
)

router.register(
    r'tests',
    LabTestViewSet
)

urlpatterns = router.urls