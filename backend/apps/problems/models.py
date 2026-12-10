from django.conf import settings
from django.db import models

PLATFORMS = [("codeforces", "Codeforces"), ("atcoder", "AtCoder"),
             ("leetcode", "LeetCode"), ("codechef", "CodeChef"), ("quera", "Quera")]
STATUSES = [("solved", "Solved"), ("attempted", "Attempted"),
            ("unsolved", "Unsolved"), ("revising", "Revising")]


class Tag(models.Model):
    name = models.CharField(max_length=60, unique=True)

    def __str__(self):
        return self.name


class Problem(models.Model):
    platform = models.CharField(max_length=20, choices=PLATFORMS)
    external_id = models.CharField(max_length=60)
    title = models.CharField(max_length=200)
    url = models.URLField(blank=True)
    rating = models.IntegerField(default=0)
    tags = models.ManyToManyField(Tag, blank=True, related_name="problems")

    class Meta:
        unique_together = ("platform", "external_id")

    @property
    def difficulty_band(self):
        r = self.rating
        if r < 1100: return "800-1000"
        if r < 1400: return "1100-1300"
        if r < 1700: return "1400-1600"
        if r < 2000: return "1700-1900"
        if r < 2300: return "2000-2200"
        return "2300+"

    def __str__(self):
        return self.title


class SolveRecord(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
                             related_name="solve_records")
    problem = models.ForeignKey(Problem, on_delete=models.CASCADE, related_name="records")
    status = models.CharField(max_length=20, choices=STATUSES, default="attempted")
    bookmarked = models.BooleanField(default=False)
    attempts = models.PositiveIntegerField(default=1)
    time_spent_minutes = models.PositiveIntegerField(default=0)
    notes = models.TextField(blank=True)
    solution_url = models.URLField(blank=True)
    date_added = models.DateField(auto_now_add=True)
    date_solved = models.DateField(null=True, blank=True)

    class Meta:
        unique_together = ("user", "problem")
        ordering = ["-date_added"]
