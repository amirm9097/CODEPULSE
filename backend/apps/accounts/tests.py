from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
from apps.accounts.models import Profile

User = get_user_model()


class AuthTests(APITestCase):
    def test_register_returns_tokens(self):
        res = self.client.post("/api/auth/register/", {
            "username": "newuser", "email": "new@x.com", "password": "strongpass1"})
        self.assertEqual(res.status_code, 201)
        self.assertIn("access", res.data)
        self.assertTrue(User.objects.filter(username="newuser").exists())

    def test_duplicate_email_rejected(self):
        User.objects.create_user("a", "dup@x.com", "pass12345")
        res = self.client.post("/api/auth/register/", {
            "username": "b", "email": "dup@x.com", "password": "strongpass1"})
        self.assertEqual(res.status_code, 400)

    def test_protected_route_requires_auth(self):
        self.assertEqual(self.client.get("/api/auth/me/").status_code, 401)

    def test_login_and_me(self):
        u = User.objects.create_user("login", "l@x.com", "strongpass1")
        Profile.objects.create(user=u)
        token = self.client.post("/api/auth/login/", {
            "username": "login", "password": "strongpass1"}).data["access"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token}")
        res = self.client.get("/api/auth/me/")
        self.assertEqual(res.data["username"], "login")
