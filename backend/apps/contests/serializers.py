from rest_framework import serializers
from .models import Contest, Participation


class ContestSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contest
        fields = ["id", "platform", "external_id", "name", "start_time", "url"]


class ParticipationSerializer(serializers.ModelSerializer):
    contest = ContestSerializer(read_only=True)
    contest_id = serializers.PrimaryKeyRelatedField(
        source="contest", queryset=Contest.objects.all(), write_only=True)
    rating_change = serializers.ReadOnlyField()

    class Meta:
        model = Participation
        fields = ["id", "contest", "contest_id", "rank", "rating_before",
                  "rating_after", "rating_change", "problems_solved",
                  "problems_total", "notes", "lessons"]
