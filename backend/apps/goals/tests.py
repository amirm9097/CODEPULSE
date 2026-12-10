from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
from .models import Goal

User = get_user_model()


class GoalTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user("u", "u@x.com", "pass12345")
        self.client.force_authenticate(self.user)

    def test_progress_and_completion(self):
        g = Goal.objects.create(user=self.user, title="Solve 10", target=10, current=10)
        self.assertEqual(g.progress, 100)
        self.assertTrue(g.completed)

    def test_target_validation(self):
        res = self.client.post("/api/goals/", {"title": "bad", "target": 0})
        self.assertEqual(res.status_code, 400)
