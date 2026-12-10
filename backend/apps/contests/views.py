from rest_framework import viewsets, permissions
from apps.core.mixins import OwnedModelViewSet
from .models import Contest, Participation
from .serializers import ContestSerializer, ParticipationSerializer


class ContestViewSet(viewsets.ModelViewSet):
    queryset = Contest.objects.all()
    serializer_class = ContestSerializer
    permission_classes = [permissions.IsAuthenticated]


class ParticipationViewSet(OwnedModelViewSet):
    queryset = Participation.objects.select_related("contest")
    serializer_class = ParticipationSerializer
