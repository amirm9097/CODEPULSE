from rest_framework.decorators import action
from rest_framework.response import Response
from apps.core.mixins import OwnedModelViewSet
from .models import ReviewItem
from .serializers import ReviewItemSerializer


class ReviewItemViewSet(OwnedModelViewSet):
    queryset = ReviewItem.objects.select_related("problem")
    serializer_class = ReviewItemSerializer

    @action(detail=True, methods=["post"])
    def rate(self, request, pk=None):
        rating = request.data.get("rating")
        if rating not in ("easy", "medium", "difficult"):
            return Response({"detail": "rating must be easy, medium or difficult."},
                            status=400)
        item = self.get_object()
        days = item.apply_rating(rating)
        return Response({**ReviewItemSerializer(item).data, "interval_days": days})
