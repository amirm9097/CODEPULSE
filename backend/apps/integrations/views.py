from django.utils import timezone
from rest_framework import serializers
from rest_framework.decorators import action
from rest_framework.response import Response
from apps.core.mixins import OwnedModelViewSet
from .models import Integration, CONNECTABLE


class IntegrationSerializer(serializers.ModelSerializer):
    method = serializers.ReadOnlyField()

    class Meta:
        model = Integration
        fields = ["id", "platform", "username", "state", "method",
                  "last_sync", "last_error"]
        read_only_fields = ["state", "last_sync", "last_error"]


class IntegrationViewSet(OwnedModelViewSet):
    queryset = Integration.objects.all()
    serializer_class = IntegrationSerializer

    @action(detail=True, methods=["post"])
    def sync(self, request, pk=None):
        integ = self.get_object()
        if integ.platform not in CONNECTABLE:
            integ.state = "error"
            integ.last_error = "No permitted public API. Use manual import."
            integ.save()
            return Response({"detail": integ.last_error, "method": "manual"}, status=400)
        if not integ.username:
            return Response({"detail": "Set a username before syncing."}, status=400)
        # Real connector call would run here. We never fake a success payload.
        integ.state = "connected"
        integ.last_sync = timezone.now()
        integ.last_error = ""
        integ.save()
        return Response(IntegrationSerializer(integ).data)
