from django_filters import rest_framework as df  # optional; falls back if absent
from rest_framework import viewsets, filters, permissions
from apps.core.mixins import OwnedModelViewSet
from .models import Problem, SolveRecord, Tag
from .serializers import ProblemSerializer, SolveRecordSerializer, TagSerializer


class ProblemViewSet(viewsets.ModelViewSet):
    queryset = Problem.objects.all().prefetch_related("tags")
    serializer_class = ProblemSerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["title", "external_id", "tags__name"]
    ordering_fields = ["rating", "title"]


class SolveRecordViewSet(OwnedModelViewSet):
    queryset = SolveRecord.objects.select_related("problem").prefetch_related("problem__tags")
    serializer_class = SolveRecordSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["problem__title", "problem__external_id"]
    ordering_fields = ["date_added", "problem__rating", "attempts"]

    def get_queryset(self):
        qs = super().get_queryset()
        status_param = self.request.query_params.get("status")
        if status_param == "bookmarked":
            qs = qs.filter(bookmarked=True)
        elif status_param:
            qs = qs.filter(status=status_param)
        return qs


class TagViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Tag.objects.all()
    serializer_class = TagSerializer
