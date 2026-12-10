from django.conf import settings
from django.db import models
from apps.problems.models import PLATFORMS

# API availability honesty: only platforms with permitted programmatic access
# are flagged connectable; the rest are manual-import only.
CONNECTABLE = {"codeforces"}
SYNC_STATES = [("disconnected", "Disconnected"), ("connected", "Connected"),
               ("syncing", "Syncing"), ("error", "Error")]


class Integration(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
                             related_name="integrations")
    platform = models.CharField(max_length=20, choices=PLATFORMS)
    username = models.CharField(max_length=120, blank=True)
    state = models.CharField(max_length=20, choices=SYNC_STATES, default="disconnected")
    last_sync = models.DateTimeField(null=True, blank=True)
    last_error = models.CharField(max_length=255, blank=True)

    class Meta:
        unique_together = ("user", "platform")

    @property
    def method(self):
        return "api" if self.platform in CONNECTABLE else "manual"
