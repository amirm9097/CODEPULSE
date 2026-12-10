from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
from .models import Problem, SolveRecord

User = get_user_model()


class ProblemTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user("u", "u@x.com", "pass12345")
        self.other = User.objects.create_user("o", "o@x.com", "pass12345")
        self.client.force_authenticate(self.user)
        self.prob = Problem.objects.create(platform="codeforces",
            external_id="1A", title="Theatre Square", rating=1000)

    def test_difficulty_band(self):
        self.assertEqual(self.prob.difficulty_band, "800-1000")

    def test_records_are_user_scoped(self):
        SolveRecord.objects.create(user=self.other, problem=self.prob, status="solved")
        res = self.client.get("/api/records/")
        self.assertEqual(res.data["count"], 0)

    def test_create_record(self):
        res = self.client.post("/api/records/", {
            "problem_id": self.prob.id, "status": "solved", "attempts": 2})
        self.assertEqual(res.status_code, 201)
        self.assertEqual(SolveRecord.objects.get().attempts, 2)

    def test_attempts_validation(self):
        res = self.client.post("/api/records/", {
            "problem_id": self.prob.id, "attempts": 0})
        self.assertEqual(res.status_code, 400)
