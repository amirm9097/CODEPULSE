from datetime import timedelta
from django.conf import settings
from django.db import models
from django.utils import timezone
from apps.problems.models import Problem

PRIORITIES = [("high", "High"), ("medium", "Medium"), ("low", "Low")]
# Spaced-repetition stages in days
STAGE_DAYS = [1, 3, 7, 30, 90]


class ReviewItem(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
                             related_name="reviews")
    problem = models.ForeignKey(Problem, on_delete=models.CASCADE)
    priority = models.CharField(max_length=10, choices=PRIORITIES, default="medium")
    stage = models.PositiveIntegerField(default=0)
    last_reviewed = models.DateField(null=True, blank=True)
    next_review = models.DateField(default=timezone.now)

    class Meta:
        unique_together = ("user", "problem")
        ordering = ["next_review"]

    def apply_rating(self, rating):
        """Easy advances, Medium holds, Difficult resets. Returns next interval days."""
        if rating == "easy":
            self.stage = min(self.stage + 1, len(STAGE_DAYS) - 1)
        elif rating == "difficult":
            self.stage = 0
        days = STAGE_DAYS[self.stage]
        self.last_reviewed = timezone.now().date()
        self.next_review = timezone.now().date() + timedelta(days=days)
        self.save()
        return days
