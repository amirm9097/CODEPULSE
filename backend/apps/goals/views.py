from apps.core.mixins import OwnedModelViewSet
from .models import Goal
from .serializers import GoalSerializer


class GoalViewSet(OwnedModelViewSet):
    queryset = Goal.objects.all()
    serializer_class = GoalSerializer
