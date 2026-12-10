from django.conf import settings
from django.db import models

CATEGORIES = [("practice", "Practice"), ("rating", "Rating"),
              ("topic", "Topic mastery"), ("contests", "Contests"),
              ("review", "Review")]


class Goal(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
                             related_name="goals")
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=20, choices=CATEGORIES, default="practice")
    target = models.PositiveIntegerField()
    current = models.PositiveIntegerField(default=0)
    deadline = models.DateField(null=True, blank=True)
    completed = models.BooleanField(default=False)
    created = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["completed", "-created"]

    @property
    def progress(self):
        if self.target == 0:
            return 0
        return min(100, round(self.current / self.target * 100))

    def save(self, *args, **kwargs):
        self.completed = self.current >= self.target
        super().save(*args, **kwargs)
