from rest_framework import serializers
from .models import Problem, SolveRecord, Tag


class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = ["id", "name"]


class ProblemSerializer(serializers.ModelSerializer):
    tags = serializers.SlugRelatedField(
        slug_field="name", queryset=Tag.objects.all(), many=True, required=False)
    difficulty_band = serializers.ReadOnlyField()

    class Meta:
        model = Problem
        fields = ["id", "platform", "external_id", "title", "url",
                  "rating", "tags", "difficulty_band"]


class SolveRecordSerializer(serializers.ModelSerializer):
    problem = ProblemSerializer(read_only=True)
    problem_id = serializers.PrimaryKeyRelatedField(
        source="problem", queryset=Problem.objects.all(), write_only=True)

    class Meta:
        model = SolveRecord
        fields = ["id", "problem", "problem_id", "status", "bookmarked",
                  "attempts", "time_spent_minutes", "notes", "solution_url",
                  "date_added", "date_solved"]

    def validate_attempts(self, v):
        if v < 1:
            raise serializers.ValidationError("Attempts must be at least 1.")
        return v
