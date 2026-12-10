from rest_framework.routers import DefaultRouter
from .views import ReviewItemViewSet

router = DefaultRouter()
router.register("reviews", ReviewItemViewSet)
urlpatterns = router.urls
