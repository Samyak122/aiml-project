import os
import tempfile
import unittest

_test_dir = tempfile.TemporaryDirectory()
os.environ["CROPGUARD_DB_PATH"] = os.path.join(_test_dir.name, "auth.sqlite3")

import app as cropguard


class AuthenticationTests(unittest.TestCase):
    def setUp(self):
        with cropguard._connect_db() as connection:
            connection.execute("DELETE FROM users")
            connection.execute("DELETE FROM auth_login_attempts")
            connection.execute("DELETE FROM auth_registration_attempts")
        self.client = cropguard.app.test_client()

    def registration(self):
        return {
            "name": "CropGuard Test",
            "birth_date": "1990-01-01",
            "mobile": "+919876543210",
            "password": "a-long-test-password",
        }

    def test_protected_pages_and_apis_require_login(self):
        for path in ("/detect.html", "/dashboard.html", "/model.html", "/about.html"):
            response = self.client.get(path)
            self.assertEqual(response.status_code, 302)
            self.assertIn("/login.html", response.location)
            response.close()
        self.assertEqual(self.client.post("/api/predict").status_code, 401)
        self.assertEqual(self.client.post("/api/chat", json={"message": "hello"}).status_code, 401)

    def test_registration_creates_account_and_signs_in_immediately(self):
        response = self.client.post("/api/auth/register", json=self.registration())
        self.assertEqual(response.status_code, 201)
        self.assertEqual(self.client.get("/api/auth/me").status_code, 200)
        with cropguard._connect_db() as connection:
            user = connection.execute("SELECT password_hash FROM users WHERE mobile=?", ("+919876543210",)).fetchone()
        self.assertNotEqual(user["password_hash"], self.registration()["password"])
        response = self.client.get("/dashboard.html")
        self.assertEqual(response.status_code, 200)
        response.close()
        duplicate = self.client.post("/api/auth/register", json=self.registration())
        self.assertEqual(duplicate.status_code, 409)

        response = self.client.post(
            "/api/auth/logout",
            headers={"Origin": "http://localhost:5000"},
        )
        self.assertEqual(response.status_code, 200)
        response = self.client.get("/dashboard.html")
        self.assertEqual(response.status_code, 302)
        response.close()

    def test_password_login_and_registration_rate_limit(self):
        response = self.client.post("/api/auth/register", json=self.registration())
        self.assertEqual(response.status_code, 201)
        self.client.post("/api/auth/logout")
        response = self.client.post(
            "/api/auth/login",
            json={"mobile": "9876543210", "password": "a-long-test-password"},
        )
        self.assertEqual(response.status_code, 200)
        response = self.client.get("/model.html")
        self.assertEqual(response.status_code, 200)
        response.close()

        for offset in range(1, 5):
            payload = self.registration()
            payload["mobile"] = f"987654321{offset}"
            response = self.client.post("/api/auth/register", json=payload)
            self.assertEqual(response.status_code, 201)
        payload = self.registration()
        payload["mobile"] = "9876543215"
        self.assertEqual(self.client.post("/api/auth/register", json=payload).status_code, 429)


if __name__ == "__main__":
    unittest.main()
