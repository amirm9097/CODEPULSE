from django.conf import settings
from django.db import models
from apps.problems.models import PLATFORMS


class Contest(models.Model):
    platform = models.CharField(max_length=20, choices=PLATFORMS)
    external_id = models.CharField(max_length=60, blank=True)
    name = models.CharField(max_length=200)
    start_time = models.DateTimeField(null=True, blank=True)
    url = models.URLField(blank=True)

    def __str__(self):
        return self.name


class Participation(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
                             related_name="participations")
    contest = models.ForeignKey(Contest, on_delete=models.CASCADE)
    rank = models.PositiveIntegerField(default=0)
    rating_before = models.IntegerField(default=0)
    rating_after = models.IntegerField(default=0)
    problems_solved = models.PositiveIntegerField(default=0)
    problems_total = models.PositiveIntegerField(default=0)
    notes = models.TextField(blank=True)
    lessons = models.TextField(blank=True)

    class Meta:
        ordering = ["-contest__start_time"]

    @property
    def rating_change(self):
        return self.rating_after - self.rating_before
