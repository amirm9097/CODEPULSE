from rest_framework.routers import DefaultRouter
from .views import ContestViewSet, ParticipationViewSet

router = DefaultRouter()
router.register("contests", ContestViewSet)
router.register("participations", ParticipationViewSet)
urlpatterns = router.urls
