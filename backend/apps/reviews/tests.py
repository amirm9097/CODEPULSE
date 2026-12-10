from datetime import timedelta
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from apps.problems.models import Problem
from .models import ReviewItem

User = get_user_model()


class ReviewTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user("u", "u@x.com", "pass12345")
        self.client.force_authenticate(self.user)
        self.prob = Problem.objects.create(platform="codeforces",
            external_id="2B", title="X", rating=1500)
        self.item = ReviewItem.objects.create(user=self.user, problem=self.prob)

    def test_easy_advances_interval(self):
        res = self.client.post(f"/api/reviews/{self.item.id}/rate/", {"rating": "easy"})
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.data["interval_days"], 3)  # stage 0 -> 1

    def test_difficult_resets_interval(self):
        self.item.stage = 3
        self.item.save()
        res = self.client.post(f"/api/reviews/{self.item.id}/rate/", {"rating": "difficult"})
        self.assertEqual(res.data["interval_days"], 1)

    def test_invalid_rating_rejected(self):
        res = self.client.post(f"/api/reviews/{self.item.id}/rate/", {"rating": "nope"})
        self.assertEqual(res.status_code, 400)
