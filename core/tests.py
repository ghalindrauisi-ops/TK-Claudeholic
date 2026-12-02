import json
from unittest.mock import patch

from django.test import TestCase, override_settings


class GoogleAuthAndRoutesTests(TestCase):
    def test_frontend_html_routes(self):
        for url in ("/", "/index.html", "/ClaudeHolic.html", "/claudeholic.html", "/claudeholic/"):
            res = self.client.get(url)
            self.assertEqual(res.status_code, 200, f"Route {url} should return 200")

    @override_settings(GOOGLE_CLIENT_ID="test-client-id.apps.googleusercontent.com", ALLOWED_EMAIL_DOMAINS=[])
    def test_auth_config_returns_client_id(self):
        res = self.client.get("/api/auth/config")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertTrue(data["googleAuthEnabled"])
        self.assertEqual(data["googleClientId"], "test-client-id.apps.googleusercontent.com")

    @override_settings(GOOGLE_CLIENT_ID="test-client-id.apps.googleusercontent.com", ALLOWED_EMAIL_DOMAINS=[])
    @patch("core.views.verify_google_id_token")
    def test_google_login_onboarding_sync_and_logout_flow(self, mock_verify):
        mock_verify.return_value = {
            "sub": "google-sub-123456",
            "email": "mahasiswa.ui@gmail.com",
            "email_verified": True,
            "name": "Budi Santoso",
            "picture": "https://lh3.googleusercontent.com/a/example",
            "iss": "https://accounts.google.com",
        }

        # 1. Login Google pertama kali -> needsOnboarding = True
        res = self.client.post(
            "/api/auth/google",
            data=json.dumps({"credential": "fake-jwt-token"}),
            content_type="application/json",
        )
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertTrue(body["ok"])
        self.assertTrue(body["needsOnboarding"])
        self.assertEqual(body["user"]["email"], "mahasiswa.ui@gmail.com")
        self.assertEqual(body["user"]["photoUrl"], "https://lh3.googleusercontent.com/a/example")

        # 2. Cek /api/auth/me -> sudah login di Django session
        me_res = self.client.get("/api/auth/me")
        self.assertEqual(me_res.status_code, 200)
        self.assertTrue(me_res.json()["authenticated"])

        # 3. Simpan onboarding via /api/user/sync
        sync_res = self.client.post(
            "/api/user/sync",
            data=json.dumps(
                {
                    "user": {
                        "email": "mahasiswa.ui@gmail.com",
                        "name": "Budi Santoso",
                        "univ": "Universitas Indonesia",
                        "major": "Ilmu Komputer",
                        "batch": "2024",
                        "photoUrl": "https://lh3.googleusercontent.com/a/example",
                        "interests": ["Lomba & Kompetisi"],
                        "skills": ["Python", "Django"],
                        "achievements": [],
                    },
                    "savedIds": ["opp-1", "opp-2"],
                }
            ),
            content_type="application/json",
        )
        self.assertEqual(sync_res.status_code, 200)
        self.assertTrue(sync_res.json()["user"]["onboardingCompleted"])

        # 4. Login Google lagi -> tidak perlu onboarding lagi
        res2 = self.client.post(
            "/api/auth/google",
            data=json.dumps({"credential": "fake-jwt-token"}),
            content_type="application/json",
        )
        self.assertEqual(res2.status_code, 200)
        self.assertFalse(res2.json()["needsOnboarding"])
        self.assertEqual(res2.json()["savedIds"], ["opp-1", "opp-2"])

        # 5. Logout -> session bersih
        out_res = self.client.post("/api/auth/logout")
        self.assertEqual(out_res.status_code, 200)
        me_after = self.client.get("/api/auth/me")
        self.assertFalse(me_after.json()["authenticated"])

    @override_settings(GOOGLE_CLIENT_ID="test-client-id.apps.googleusercontent.com")
    @patch("core.views.verify_google_id_token", side_effect=ValueError("Token Google tidak valid."))
    def test_google_login_invalid_token_returns_401(self, _mock_verify):
        res = self.client.post(
            "/api/auth/google",
            data=json.dumps({"credential": "bad-token"}),
            content_type="application/json",
        )
        self.assertEqual(res.status_code, 401)
        self.assertFalse(res.json()["ok"])
