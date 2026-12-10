from rest_framework.routers import DefaultRouter
from .views import ProblemViewSet, SolveRecordViewSet, TagViewSet

router = DefaultRouter()
router.register("problems", ProblemViewSet)
router.register("records", SolveRecordViewSet)
router.register("tags", TagViewSet)
urlpatterns = router.urls
