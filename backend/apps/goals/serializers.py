from rest_framework import serializers
from .models import Goal


class GoalSerializer(serializers.ModelSerializer):
    progress = serializers.ReadOnlyField()

    class Meta:
        model = Goal
        fields = ["id", "title", "category", "target", "current",
                  "deadline", "completed", "progress", "created"]
        read_only_fields = ["completed", "created"]

    def validate(self, data):
        if data.get("target", 1) < 1:
            raise serializers.ValidationError({"target": "Target must be positive."})
        return data
