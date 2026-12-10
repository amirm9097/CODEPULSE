from rest_framework import serializers
from apps.problems.serializers import ProblemSerializer
from apps.problems.models import Problem
from .models import ReviewItem


class ReviewItemSerializer(serializers.ModelSerializer):
    problem = ProblemSerializer(read_only=True)
    problem_id = serializers.PrimaryKeyRelatedField(
        source="problem", queryset=Problem.objects.all(), write_only=True)

    class Meta:
        model = ReviewItem
        fields = ["id", "problem", "problem_id", "priority", "stage",
                  "last_reviewed", "next_review"]
        read_only_fields = ["stage", "last_reviewed", "next_review"]
