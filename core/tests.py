import json
from pathlib import Path
import tempfile
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings

from .models import DirectMessage, Feedback, Friendship, MatchInvite, Notification, Opportunity, Room, RoomJoinRequest, StudentProfile

User = get_user_model()

# Minimal valid magic-byte payloads untuk pengujian upload media
SAMPLE_PNG_BYTES = b"\x89PNG\r\n\x1a\n" + b"\x00" * 32
SAMPLE_JPG_BYTES = b"\xff\xd8\xff\xe0" + b"\x00" * 32
SAMPLE_WEBP_BYTES = b"RIFF\x24\x00\x00\x00WEBP" + b"\x00" * 24
SAMPLE_PDF_BYTES = b"%PDF-1.4\n1 0 obj\n<<>>\nendobj\n%%EOF\n"


def _create_student(email, name, univ="Universitas Indonesia", major="Ilmu Komputer", interests=None, skills=None, achievements=None):
    user = User.objects.create_user(username=email, email=email, password="password123")
    profile = StudentProfile.objects.create(
        user=user,
        name=name,
        univ=univ,
        major=major,
        batch="2024",
        interests=interests if interests is not None else ["Lomba & Kompetisi"],
        skills=skills if skills is not None else ["Python"],
        achievements=achievements if achievements is not None else [],
        onboarding_completed=True,
        auth_provider="google",
    )
    return user, profile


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


class MediaUploadTests(TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.override = override_settings(
            MEDIA_ROOT=Path(self.temp_dir.name),
            MEDIA_URL="/media/",
            MAX_UPLOAD_SIZE_BYTES=2 * 1024 * 1024,
        )
        self.override.enable()
        self.user, self.profile = _create_student(
            "uploader@ui.ac.id",
            "Raka Uploader",
            achievements=[{"id": "ach-1", "title": "Juara 1 GEMASTIK", "meta": "2026"}],
        )

    def tearDown(self):
        self.override.disable()
        self.temp_dir.cleanup()

    def test_upload_avatar_requires_login(self):
        f = SimpleUploadedFile("avatar.png", SAMPLE_PNG_BYTES, content_type="image/png")
        res = self.client.post("/api/upload/avatar", {"file": f})
        self.assertEqual(res.status_code, 401)

    def test_upload_avatar_valid_png_jpg_webp_updates_profile(self):
        self.client.force_login(self.user)
        samples = [
            ("photo.png", SAMPLE_PNG_BYTES, "image/png"),
            ("photo.jpg", SAMPLE_JPG_BYTES, "image/jpeg"),
            ("photo.webp", SAMPLE_WEBP_BYTES, "image/webp"),
        ]
        for fname, content, mime in samples:
            f = SimpleUploadedFile(fname, content, content_type=mime)
            res = self.client.post("/api/upload/avatar", {"file": f})
            self.assertEqual(res.status_code, 201, res.content)
            body = res.json()
            self.assertTrue(body["ok"])
            self.assertTrue(body["url"].startswith("/media/avatars/"))
            saved_path = Path(self.temp_dir.name) / "avatars" / body["filename"]
            self.assertTrue(saved_path.exists())

            self.profile.refresh_from_db()
            self.assertEqual(self.profile.photo_url, body["url"])

    def test_upload_avatar_rejects_pdf_and_spoofed_file(self):
        self.client.force_login(self.user)

        pdf = SimpleUploadedFile("doc.pdf", SAMPLE_PDF_BYTES, content_type="application/pdf")
        res_pdf = self.client.post("/api/upload/avatar", {"file": pdf})
        self.assertEqual(res_pdf.status_code, 400)

        fake_png = SimpleUploadedFile("evil.png", b"NOT_A_REAL_PNG_FILE", content_type="image/png")
        res_fake = self.client.post("/api/upload/avatar", {"file": fake_png})
        self.assertEqual(res_fake.status_code, 400)

    def test_upload_avatar_rejects_oversized_file(self):
        self.client.force_login(self.user)
        big_png = SimpleUploadedFile(
            "huge.png",
            SAMPLE_PNG_BYTES + b"\x00" * (2 * 1024 * 1024 + 10),
            content_type="image/png",
        )
        res = self.client.post("/api/upload/avatar", {"file": big_png})
        self.assertEqual(res.status_code, 400)

    def test_upload_certificate_valid_pdf_and_attaches_to_achievement(self):
        self.client.force_login(self.user)
        pdf = SimpleUploadedFile("gemastik.pdf", SAMPLE_PDF_BYTES, content_type="application/pdf")
        res = self.client.post("/api/upload/certificate", {"file": pdf, "achievement_id": "ach-1"})
        self.assertEqual(res.status_code, 201, res.content)
        body = res.json()
        self.assertTrue(body["ok"])
        self.assertEqual(body["certType"], "pdf")
        self.assertTrue(body["attached_to_achievement"])
        self.assertTrue(body["url"].startswith("/media/certificates/"))

        self.profile.refresh_from_db()
        self.assertEqual(self.profile.achievements[0]["certUrl"], body["url"])
        self.assertEqual(self.profile.achievements[0]["certType"], "pdf")

    def test_upload_certificate_rejects_unsupported_extension_and_oversized(self):
        self.client.force_login(self.user)
        txt = SimpleUploadedFile("notes.txt", b"hello world", content_type="text/plain")
        res_txt = self.client.post("/api/upload/certificate", {"file": txt})
        self.assertEqual(res_txt.status_code, 400)

        big_pdf = SimpleUploadedFile(
            "big.pdf",
            SAMPLE_PDF_BYTES + b"0" * (2 * 1024 * 1024 + 10),
            content_type="application/pdf",
        )
        res_big = self.client.post("/api/upload/certificate", {"file": big_pdf})
        self.assertEqual(res_big.status_code, 400)


class MatchAndDiscoveryTests(TestCase):
    def setUp(self):
        self.me, self.me_profile = _create_student(
            "me@ui.ac.id",
            "Raka Pratama",
            univ="Universitas Indonesia",
            major="Sistem Informasi",
            interests=["Lomba & Kompetisi", "AI & Data Science"],
            skills=["Python", "Django"],
        )
        # Kandidat ideal: 2 minat sama + 3 skill pelengkap (non-duplikat) + lintas jurusan & kampus + prestasi
        self.ideal_user, _ = _create_student(
            "nadia@itb.ac.id",
            "Nadia Desain",
            univ="ITB",
            major="DKV",
            interests=["Lomba & Kompetisi", "AI & Data Science"],
            skills=["UI/UX Design", "Figma", "Pitching"],
            achievements=[{"id": "a1", "title": "Best UX"}],
        )
        # Kandidat kurang cocok: minat beda + skill duplikat persis + kampus & jurusan sama
        self.clone_user, _ = _create_student(
            "clone@ui.ac.id",
            "Budi Clone",
            univ="Universitas Indonesia",
            major="Sistem Informasi",
            interests=["Events"],
            skills=["Python", "Django"],
        )

    def test_match_requires_auth(self):
        res = self.client.get("/api/match")
        self.assertEqual(res.status_code, 401)

    def test_match_ranks_complementary_shared_interest_higher(self):
        self.client.force_login(self.me)
        res = self.client.get("/api/match")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(data["count"], 2)

        top = data["results"][0]
        second = data["results"][1]
        self.assertEqual(top["email"], "nadia@itb.ac.id")
        self.assertEqual(second["email"], "clone@ui.ac.id")
        self.assertGreater(top["match_score"], second["match_score"])
        self.assertEqual(len(top["common_interests"]), 2)
        self.assertEqual(len(top["complementary_skills"]), 3)
        self.assertEqual(second["complementary_skills"], [])

    def test_match_invite_persist_notify_and_respond(self):
        self.client.force_login(self.me)

        # Tidak boleh undang diri sendiri
        self_res = self.client.post(
            "/api/match/invite",
            data=json.dumps({"user_id": self.me.id}),
            content_type="application/json",
        )
        self.assertEqual(self_res.status_code, 400)

        # Kirim ajakan kolaborasi ke Nadia
        res = self.client.post(
            "/api/match/invite",
            data=json.dumps(
                {
                    "user_id": self.ideal_user.id,
                    "category": "Lomba & Kompetisi",
                    "message": "Yuk gabung tim GEMASTIK!",
                }
            ),
            content_type="application/json",
        )
        self.assertEqual(res.status_code, 201)
        body = res.json()
        self.assertTrue(body["created"])
        invite_id = body["invite"]["id"]
        self.assertEqual(MatchInvite.objects.filter(id=invite_id, status="pending").count(), 1)
        self.assertTrue(
            Notification.objects.filter(
                recipient_email="nadia@itb.ac.id", notif_type="match_invite"
            ).exists()
        )

        # Duplikat pending tidak bikin row kedua
        dup_res = self.client.post(
            "/api/match/invite",
            data=json.dumps({"user_id": self.ideal_user.id}),
            content_type="application/json",
        )
        self.assertEqual(dup_res.status_code, 200)
        self.assertFalse(dup_res.json()["created"])

        # Nadia melihat dan menerima ajakan
        self.client.force_login(self.ideal_user)
        list_res = self.client.get("/api/match/invites")
        self.assertEqual(list_res.status_code, 200)
        self.assertEqual(len(list_res.json()["received"]), 1)

        resp_res = self.client.post(
            f"/api/match/invites/{invite_id}/respond",
            data=json.dumps({"action": "accept"}),
            content_type="application/json",
        )
        self.assertEqual(resp_res.status_code, 200)
        self.assertEqual(resp_res.json()["invite"]["status"], "accepted")

    def test_users_discover_filters_and_excludes_self(self):
        self.client.force_login(self.me)
        Friendship.objects.create(
            from_user=self.me, to_user=self.ideal_user, status=Friendship.Status.ACCEPTED
        )

        res = self.client.get("/api/users/discover?q=figma")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(data["count"], 1)
        self.assertEqual(data["results"][0]["email"], "nadia@itb.ac.id")
        self.assertEqual(data["results"][0]["friend_status"], "accepted")

        res_all = self.client.get("/api/users/discover")
        emails = [u["email"] for u in res_all.json()["results"]]
        self.assertNotIn("me@ui.ac.id", emails)
        self.assertEqual(len(emails), 2)


class FriendshipTwoWayTests(TestCase):
    def setUp(self):
        self.alice, _ = _create_student("alice@ui.ac.id", "Alice")
        self.bob, _ = _create_student("bob@itb.ac.id", "Bob")
        self.charlie, _ = _create_student("charlie@ugm.ac.id", "Charlie")

    def test_friend_request_reject_resend_accept_and_remove_flow(self):
        # 1. Alice kirim request ke Bob
        self.client.force_login(self.alice)
        req_res = self.client.post(
            "/api/friends/request/",
            data=json.dumps({"user_id": self.bob.id}),
            content_type="application/json",
        )
        self.assertEqual(req_res.status_code, 201)
        req_id = req_res.json()["request_id"]
        self.assertEqual(req_res.json()["status"], "pending")

        # Cek sent_requests di Alice
        alice_list = self.client.get("/api/friends/").json()
        self.assertEqual(len(alice_list["sent_requests"]), 1)
        self.assertEqual(len(alice_list["friends"]), 0)

        # Charlie tidak boleh accept/reject request milik Bob
        self.client.force_login(self.charlie)
        self.assertEqual(self.client.post(f"/api/friends/{req_id}/reject/").status_code, 404)

        # 2. Bob menolak request -> status = rejected
        self.client.force_login(self.bob)
        rej_res = self.client.post(f"/api/friends/{req_id}/reject/")
        self.assertEqual(rej_res.status_code, 200)
        self.assertEqual(rej_res.json()["status"], "rejected")

        # Tidak boleh accept request yang sudah rejected -> 409
        self.assertEqual(self.client.post(f"/api/friends/{req_id}/accept/").status_code, 409)

        # 3. Alice kirim ulang request ke Bob -> reset jadi pending lagi
        self.client.force_login(self.alice)
        resend_res = self.client.post(
            "/api/friends/request/",
            data=json.dumps({"email": "bob@itb.ac.id"}),
            content_type="application/json",
        )
        self.assertEqual(resend_res.status_code, 201)
        self.assertEqual(resend_res.json()["status"], "pending")

        # 4. Bob terima request -> status = accepted & muncul di daftar teman kedua belah pihak
        self.client.force_login(self.bob)
        acc_res = self.client.post(f"/api/friends/{req_id}/accept/")
        self.assertEqual(acc_res.status_code, 200)
        self.assertEqual(acc_res.json()["status"], "accepted")

        bob_friends = self.client.get("/api/friends/").json()["friends"]
        self.assertEqual([f["email"] for f in bob_friends], ["alice@ui.ac.id"])

        self.client.force_login(self.alice)
        alice_friends = self.client.get("/api/friends/").json()["friends"]
        self.assertEqual([f["email"] for f in alice_friends], ["bob@itb.ac.id"])

        # 5. Unfriend / remove -> daftar teman kembali kosong
        rem_res = self.client.post(f"/api/friends/{self.bob.id}/remove/")
        self.assertEqual(rem_res.status_code, 200)
        self.assertEqual(self.client.get("/api/friends/").json()["friends"], [])


class EmailAuthAndStrictSecurityTests(TestCase):
    def test_register_login_me_logout_and_duplicate_rejection(self):
        # 1. Register akun baru
        reg_res = self.client.post(
            "/api/auth/register",
            data=json.dumps(
                {
                    "email": "baru@ui.ac.id",
                    "password": "rahasia123",
                    "name": "Dina Mahasiswa",
                    "univ": "Universitas Indonesia",
                    "major": "Sistem Informasi",
                }
            ),
            content_type="application/json",
        )
        self.assertEqual(reg_res.status_code, 201)
        self.assertTrue(reg_res.json()["ok"])
        self.assertFalse(reg_res.json()["needsOnboarding"])

        # Password harus ter-hash (bukan plaintext)
        user = User.objects.get(email="baru@ui.ac.id")
        self.assertNotEqual(user.password, "rahasia123")
        self.assertTrue(user.check_password("rahasia123"))

        # Duplikat email ditolak 409
        dup_res = self.client.post(
            "/api/auth/register",
            data=json.dumps({"email": "baru@ui.ac.id", "password": "rahasia123"}),
            content_type="application/json",
        )
        self.assertEqual(dup_res.status_code, 409)

        # Logout lalu login dengan password salah -> 401
        self.client.post("/api/auth/logout")
        bad_login = self.client.post(
            "/api/auth/login",
            data=json.dumps({"email": "baru@ui.ac.id", "password": "salahpassword"}),
            content_type="application/json",
        )
        self.assertEqual(bad_login.status_code, 401)

        # Login dengan password benar -> 200 & session aktif
        ok_login = self.client.post(
            "/api/auth/login",
            data=json.dumps({"email": "baru@ui.ac.id", "password": "rahasia123"}),
            content_type="application/json",
        )
        self.assertEqual(ok_login.status_code, 200)
        self.assertTrue(self.client.get("/api/auth/me").json()["authenticated"])

    def test_sensitive_endpoints_reject_spoofed_header_or_body_without_session(self):
        # Spoof X-User-Email tanpa login harus tetap ditolak 401
        spoof_headers = {"HTTP_X_USER_EMAIL": "admin@ui.ac.id"}

        opp_res = self.client.post(
            "/api/opportunities",
            data=json.dumps({"title": "Hackathon Palsu", "created_by_email": "admin@ui.ac.id"}),
            content_type="application/json",
            **spoof_headers,
        )
        self.assertEqual(opp_res.status_code, 401)

        room_res = self.client.post(
            "/api/rooms",
            data=json.dumps({"title": "Room Palsu"}),
            content_type="application/json",
            **spoof_headers,
        )
        self.assertEqual(room_res.status_code, 401)

        sync_res = self.client.post(
            "/api/user/sync",
            data=json.dumps({"user": {"email": "admin@ui.ac.id", "name": "Hacker"}}),
            content_type="application/json",
            **spoof_headers,
        )
        self.assertEqual(sync_res.status_code, 401)

        notif_res = self.client.get("/api/notifications", **spoof_headers)
        self.assertEqual(notif_res.status_code, 401)


class ExtraEndpointsAndCompatTests(TestCase):
    def setUp(self):
        self.leader, _ = _create_student("leader@ui.ac.id", "Ketua Tim", skills=["Backend"])
        self.member, _ = _create_student("member@itb.ac.id", "Anggota Tim", skills=["UI/UX"])

    def test_feedback_bootstrap_and_users_search_alias(self):
        # POST /api/feedback
        post_fb = self.client.post(
            "/api/feedback",
            data=json.dumps({"name": "Penguji", "message": "Backend Django keren!"}),
            content_type="application/json",
        )
        self.assertEqual(post_fb.status_code, 201)
        self.assertEqual(Feedback.objects.count(), 1)

        # GET /api/feedback
        get_fb = self.client.get("/api/feedback")
        self.assertEqual(get_fb.status_code, 200)
        self.assertEqual(len(get_fb.json()["feedbacks"]), 1)

        # GET /api/bootstrap
        self.client.force_login(self.leader)
        boot = self.client.get("/api/bootstrap")
        self.assertEqual(boot.status_code, 200)
        b_data = boot.json()
        self.assertEqual(len(b_data["feedbacks"]), 1)
        self.assertEqual(b_data["savedProfile"]["email"], "leader@ui.ac.id")

        # Alias GET /api/users/search?q=anggota
        search = self.client.get("/api/users/search?q=anggota")
        self.assertEqual(search.status_code, 200)
        self.assertEqual(search.json()["count"], 1)
        self.assertEqual(search.json()["results"][0]["email"], "member@itb.ac.id")

    def test_room_chat_toggle_lock_and_join_request_decide_alias(self):
        # Leader buat room
        self.client.force_login(self.leader)
        room_res = self.client.post(
            "/api/rooms",
            data=json.dumps({"title": "Tim GEMASTIK", "slots_total": 3}),
            content_type="application/json",
        )
        self.assertEqual(room_res.status_code, 201)
        room_id = room_res.json()["id"]

        # Member kirim join request
        self.client.force_login(self.member)
        jr_res = self.client.post(
            f"/api/rooms/{room_id}/join",
            data=json.dumps({"letter": "Halo saya ingin bergabung sebagai UI/UX Designer!"}),
            content_type="application/json",
        )
        self.assertEqual(jr_res.status_code, 201)
        req_id = jr_res.json()["id"]

        # Leader accept lewat alias /api/rooms/<room_id>/requests/<req_id>/decide
        self.client.force_login(self.leader)
        dec_res = self.client.post(
            f"/api/rooms/{room_id}/requests/{req_id}/decide",
            data=json.dumps({"decision": "accepted"}),
            content_type="application/json",
        )
        self.assertEqual(dec_res.status_code, 200)
        self.assertEqual(dec_res.json()["status"], "accepted")

        # Leader kunci chat via /api/rooms/<room_id>/chat-toggle
        lock_res = self.client.post(
            f"/api/rooms/{room_id}/chat-toggle",
            data=json.dumps({"chatOpen": False}),
            content_type="application/json",
        )
        self.assertEqual(lock_res.status_code, 200)
        self.assertFalse(lock_res.json()["chat_open"])

        # Member tidak bisa kirim pesan saat chat terkunci -> 403
        self.client.force_login(self.member)
        blocked_msg = self.client.post(
            f"/api/rooms/{room_id}/messages",
            data=json.dumps({"content": "Halo semua"}),
            content_type="application/json",
        )
        self.assertEqual(blocked_msg.status_code, 403)

        # Leader buka chat lagi -> member bisa kirim pesan (201)
        self.client.force_login(self.leader)
        self.client.post(
            f"/api/rooms/{room_id}/chat-toggle",
            data=json.dumps({"chatOpen": True}),
            content_type="application/json",
        )
        self.client.force_login(self.member)
        ok_msg = self.client.post(
            f"/api/rooms/{room_id}/messages",
            data=json.dumps({"content": "Halo semua, sudah bisa chat!"}),
            content_type="application/json",
        )
        self.assertEqual(ok_msg.status_code, 201)

    def test_friends_dm_compat_and_chat_unread_counter(self):
        # Leader kirim DM ke Member lewat /api/friends/dm
        self.client.force_login(self.leader)
        send_res = self.client.post(
            "/api/friends/dm",
            data=json.dumps({"friendKey": "member@itb.ac.id", "text": "Hai, cek unread ya!"}),
            content_type="application/json",
        )
        self.assertEqual(send_res.status_code, 201)

        # Member cek /api/chat/unread -> 1 belum dibaca dari leader
        self.client.force_login(self.member)
        unread_res = self.client.get("/api/chat/unread")
        self.assertEqual(unread_res.status_code, 200)
        self.assertEqual(unread_res.json()["dmUnread"].get("leader@ui.ac.id"), 1)
        self.assertEqual(unread_res.json()["totalUnread"], 1)

        # Member buka riwayat DM -> otomatis ditandai dibaca, unread jadi 0
        hist_res = self.client.get("/api/friends/dm?friendKey=leader@ui.ac.id")
        self.assertEqual(hist_res.status_code, 200)
        self.assertEqual(len(hist_res.json()["messages"]), 1)

        unread_after = self.client.get("/api/chat/unread")
        self.assertEqual(unread_after.json()["totalUnread"], 0)


class SsoUiAuthTests(TestCase):
    SAMPLE_CAS_SUCCESS_XML = """<?xml version="1.0" encoding="UTF-8"?>
<cas:serviceResponse xmlns:cas="http://www.yale.edu/tp/cas">
  <cas:authenticationSuccess>
    <cas:user>ghalindra.tes</cas:user>
    <cas:attributes>
      <cas:ldap_cn>GHALINDRA TES</cas:ldap_cn>
      <cas:kd_org>01.00.12.01</cas:kd_org>
      <cas:peran_user>mahasiswa</cas:peran_user>
      <cas:nama>Ghalindra Tes</cas:nama>
      <cas:npm>2406123456</cas:npm>
    </cas:attributes>
  </cas:authenticationSuccess>
</cas:serviceResponse>"""

    SAMPLE_CAS_FAIL_XML = """<?xml version="1.0" encoding="UTF-8"?>
<cas:serviceResponse xmlns:cas="http://www.yale.edu/tp/cas">
  <cas:authenticationFailure code="INVALID_TICKET">
    Ticket ST-BAD not recognized
  </cas:authenticationFailure>
</cas:serviceResponse>"""

    def test_sso_login_redirects_to_ui_cas2(self):
        res = self.client.get("/api/auth/sso/login")
        self.assertEqual(res.status_code, 302)
        self.assertIn("https://sso.ui.ac.id/cas2/login?", res["Location"])
        self.assertIn("api%2Fauth%2Fsso%2Fcallback", res["Location"])

    @patch("core.sso_ui.requests.get")
    def test_sso_callback_valid_ticket_logs_in_and_populates_ui_profile(self, mock_get):
        mock_resp = mock_get.return_value
        mock_resp.status_code = 200
        mock_resp.text = self.SAMPLE_CAS_SUCCESS_XML

        res = self.client.get("/api/auth/sso/callback?ticket=ST-VALID-123")
        self.assertEqual(res.status_code, 302)
        self.assertEqual(res["Location"], "/?sso=1")

        me_res = self.client.get("/api/auth/me")
        self.assertEqual(me_res.status_code, 200)
        me_data = me_res.json()
        self.assertTrue(me_data["authenticated"])
        self.assertTrue(me_data["needsOnboarding"])
        self.assertEqual(me_data["user"]["email"], "ghalindra.tes@ui.ac.id")
        self.assertEqual(me_data["user"]["name"], "Ghalindra Tes")
        self.assertEqual(me_data["user"]["univ"], "Universitas Indonesia")
        self.assertEqual(me_data["user"]["major"], "Ilmu Komputer")
        self.assertEqual(me_data["user"]["batch"], "2024")
        self.assertEqual(me_data["user"]["authProvider"], "sso_ui")
        self.assertTrue(me_data["user"]["verified"])

        # Logout via SSO local logout clears session
        logout_res = self.client.get("/api/auth/sso/logout?local=1")
        self.assertEqual(logout_res.status_code, 302)
        self.assertEqual(logout_res["Location"], "/")
        self.assertFalse(self.client.get("/api/auth/me").json()["authenticated"])

    @patch("core.sso_ui.requests.get")
    def test_sso_callback_invalid_or_missing_ticket_redirects_with_error(self, mock_get):
        missing_res = self.client.get("/api/auth/sso/callback")
        self.assertEqual(missing_res.status_code, 302)
        self.assertIn("sso_error=", missing_res["Location"])

        mock_resp = mock_get.return_value
        mock_resp.status_code = 200
        mock_resp.text = self.SAMPLE_CAS_FAIL_XML
        bad_res = self.client.get("/api/auth/sso/callback?ticket=ST-BAD")
        self.assertEqual(bad_res.status_code, 302)
        self.assertIn("sso_error=", bad_res["Location"])
        self.assertFalse(self.client.get("/api/auth/me").json()["authenticated"])

