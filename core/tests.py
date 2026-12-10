import json
from pathlib import Path
import tempfile
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings

from .models import DirectMessage, Feedback, Friendship, MatchInvite, Notification, Opportunity, Room, RoomJoinRequest, RoomMessage, StudentProfile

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
        auth_provider="sso_ui",
    )
    return user, profile


class RoutesAndSsoOnlyConfigTests(TestCase):
    def test_frontend_html_routes(self):
        for url in ("/", "/index.html", "/ClaudeHolic.html", "/claudeholic.html", "/claudeholic/", "/privacy", "/terms"):
            res = self.client.get(url)
            self.assertEqual(res.status_code, 200, f"Route {url} should return 200")

    def test_auth_config_is_sso_ui_only_and_legacy_auth_endpoints_removed(self):
        res = self.client.get("/api/auth/config")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(data["authMode"], "sso_ui")
        self.assertTrue(data["ssoUiEnabled"])
        self.assertEqual(data["ssoLoginUrl"], "/api/auth/sso/login")
        self.assertNotIn("googleClientId", data)

        # Endpoint Google & Email/Password sudah dihapus -> 404
        for removed_url in ("/api/auth/google", "/api/auth/login", "/api/auth/register"):
            r = self.client.post(removed_url, data="{}", content_type="application/json")
            self.assertEqual(r.status_code, 404, f"{removed_url} should be removed")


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


class StrictSessionSecurityTests(TestCase):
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


class BugFixRegressionTests(TestCase):
    def setUp(self):
        self.sindi, self.sindi_prof = _create_student(
            "sindi@ui.ac.id", "Sindi Ketua", skills=["Product", "UI/UX"], achievements=[{"title": "Juara 1 Compfest"}]
        )
        self.sindi_prof.photo_url = "/media/avatars/sindi.png"
        self.sindi_prof.save(update_fields=["photo_url"])

        self.member, self.member_prof = _create_student(
            "ghali@ui.ac.id", "Ghali Member", skills=["Backend", "Django"]
        )
        self.member_prof.photo_url = "/media/avatars/ghali.png"
        self.member_prof.save(update_fields=["photo_url"])

    def test_opportunity_registration_url_description_and_room_openers(self):
        self.client.force_login(self.sindi)
        opp_res = self.client.post(
            "/api/opportunities",
            data=json.dumps(
                {
                    "title": "COMPFEST 18",
                    "category": "Lomba & Kompetisi",
                    "organizer": "Fasilkom UI",
                    "description": "Kompetisi IT tahunan terbesar di Indonesia.",
                    "format": "Hybrid",
                    "benefits": ["Sertifikat", "Hadiah"],
                    "registration_url": "https://compfest.id/register",
                }
            ),
            content_type="application/json",
        )
        self.assertEqual(opp_res.status_code, 201)
        opp_data = opp_res.json()
        self.assertEqual(opp_data["registration_url"], "https://compfest.id/register")
        self.assertEqual(opp_data["registrationUrl"], "https://compfest.id/register")
        self.assertEqual(opp_data["description"], "Kompetisi IT tahunan terbesar di Indonesia.")
        self.assertEqual(opp_data["roomOpeners"], [])

        # Buka room pada opportunity tersebut -> roomOpeners otomatis muncul di card depan
        room_res = self.client.post(
            "/api/rooms",
            data=json.dumps({"title": "Tim Compfest", "opportunity_id": opp_data["id"], "slots_total": 2}),
            content_type="application/json",
        )
        self.assertEqual(room_res.status_code, 201)

        list_res = self.client.get("/api/opportunities")
        found = [o for o in list_res.json()["results"] if o["id"] == opp_data["id"]][0]
        self.assertEqual(len(found["roomOpeners"]), 1)
        self.assertEqual(found["roomOpeners"][0]["email"], "sindi@ui.ac.id")
        self.assertEqual(found["roomOpeners"][0]["photoUrl"], "/media/avatars/sindi.png")

    def test_invite_and_join_request_overlap_auto_resolves_and_persists_pending_state(self):
        # Sindi buat room berkapasitas 2 (slot 1/2)
        self.client.force_login(self.sindi)
        room = self.client.post(
            "/api/rooms",
            data=json.dumps({"title": "Tim UI", "slots_total": 2}),
            content_type="application/json",
        ).json()
        room_id = room["id"]

        # Sindi invite Ghali -> room.invitedKeys persisten setelah reload
        inv_res = self.client.post(
            f"/api/rooms/{room_id}/invite",
            data=json.dumps({"email": "ghali@ui.ac.id"}),
            content_type="application/json",
        )
        self.assertEqual(inv_res.status_code, 201)
        self.assertIn("ghali@ui.ac.id", inv_res.json()["room"]["invitedKeys"])

        # Ghali kirim Request to Join -> bootstrap mengembalikan pendingRoomIds
        self.client.force_login(self.member)
        jr_res = self.client.post(
            f"/api/rooms/{room_id}/join",
            data=json.dumps({"desiredRole": "Backend", "letter": "Halo Sindi saya ingin bergabung sebagai backend!"}),
            content_type="application/json",
        )
        self.assertEqual(jr_res.status_code, 201)
        req_id = jr_res.json()["id"]

        boot = self.client.get("/api/bootstrap").json()
        self.assertIn(str(room_id), boot["pendingRoomIds"])

        # Sindi setujui Request to Join Ghali -> slot jadi 2/2 (penuh), undangan pending otomatis beres
        self.client.force_login(self.sindi)
        acc = self.client.post(
            f"/api/rooms/{room_id}/requests/{req_id}/decide",
            data=json.dumps({"decision": "accepted"}),
            content_type="application/json",
        )
        self.assertEqual(acc.status_code, 200)

        # Cek di akun Ghali: undangan pending sudah hilang!
        self.client.force_login(self.member)
        pending_invs = self.client.get("/api/invites?status=pending").json()["results"]
        self.assertEqual(pending_invs, [])

        # Simulasi data lama di DB (stale pending invite padahal Ghali sudah anggota & room penuh)
        from .models import RoomInvite
        stale = RoomInvite.objects.get(room_id=room_id, invited_email="ghali@ui.ac.id")
        stale.status = "pending"
        stale.save()

        # Jika Ghali klik Terima pada stale invite, TIDAK boleh error 'Kuota room sudah penuh' -> 200 already_member
        resp_stale = self.client.post(
            f"/api/invites/{stale.id}/respond",
            data=json.dumps({"action": "accept"}),
            content_type="application/json",
        )
        self.assertEqual(resp_stale.status_code, 200)
        self.assertTrue(resp_stale.json()["already_member"])

    def test_user_profile_endpoint_and_chat_sender_photo(self):
        self.client.force_login(self.member)
        # Lihat profil Sindi via /api/users/profile
        prof_res = self.client.get("/api/users/profile?email=sindi@ui.ac.id")
        self.assertEqual(prof_res.status_code, 200)
        p = prof_res.json()["user"]
        self.assertEqual(p["name"], "Sindi Ketua")
        self.assertEqual(p["photoUrl"], "/media/avatars/sindi.png")
        self.assertEqual(p["achievements"][0]["title"], "Juara 1 Compfest")

        # Kirim DM -> pesan mengembalikan senderPhotoUrl
        dm_res = self.client.post(
            "/api/friends/dm",
            data=json.dumps({"friendKey": "sindi@ui.ac.id", "text": "Halo Sindi!"}),
            content_type="application/json",
        )
        self.assertEqual(dm_res.status_code, 201)
        self.assertEqual(dm_res.json()["message"]["senderPhotoUrl"], "/media/avatars/ghali.png")

        hist = self.client.get("/api/friends/dm?friendKey=sindi@ui.ac.id").json()
        self.assertEqual(hist["messages"][0]["senderPhotoUrl"], "/media/avatars/ghali.png")

    @override_settings(IS_VERCEL=True)
    def test_vercel_media_uploads_persist_as_base64_data_urls(self):
        self.client.force_login(self.sindi)
        avatar_file = SimpleUploadedFile("sindi.png", SAMPLE_PNG_BYTES, content_type="image/png")
        av_res = self.client.post("/api/upload/avatar", {"file": avatar_file})
        self.assertEqual(av_res.status_code, 201)
        av_url = av_res.json()["url"]
        self.assertTrue(av_url.startswith("data:image/png;base64,"))
        self.sindi_prof.refresh_from_db()
        self.assertEqual(self.sindi_prof.photo_url, av_url)

        self.sindi_prof.achievements = [{"id": "ach-vercel", "title": "Juara 1 UI"}]
        self.sindi_prof.save(update_fields=["achievements"])
        cert_file = SimpleUploadedFile("cert.pdf", SAMPLE_PDF_BYTES, content_type="application/pdf")
        cert_res = self.client.post(
            "/api/upload/certificate",
            {"file": cert_file, "achievement_id": "ach-vercel"},
        )
        self.assertEqual(cert_res.status_code, 201)
        cert_url = cert_res.json()["url"]
        self.assertTrue(cert_url.startswith("data:application/pdf;base64,"))
        self.sindi_prof.refresh_from_db()
        self.assertEqual(self.sindi_prof.achievements[0]["certData"], cert_url)
        self.assertEqual(self.sindi_prof.achievements[0]["certUrl"], cert_url)

    def test_opportunity_mode_fee_filters_unique_views_popular_sort_and_non_competitive_interest(self):
        self.client.force_login(self.sindi)
        # 1. Buat Lomba Online Berbayar
        lomba = self.client.post(
            "/api/opportunities",
            data=json.dumps(
                {
                    "title": "Hackathon Online Pro",
                    "category": "Lomba & Kompetisi",
                    "organizer": "BEM UI",
                    "attendance_mode": "online",
                    "fee_type": "berbayar",
                    "benefits": ["Hadiah"],
                }
            ),
            content_type="application/json",
        ).json()
        self.assertEqual(lomba["attendance_mode"], "online")
        self.assertEqual(lomba["fee_type"], "berbayar")
        self.assertEqual(lomba["format"], "Online • Berbayar")
        self.assertTrue(lomba["is_competitive"])

        # 2. Buat Workshop Offline Gratis (non-kompetitif)
        workshop = self.client.post(
            "/api/opportunities",
            data=json.dumps(
                {
                    "title": "Workshop UI/UX Dasar",
                    "category": "Workshop & Seminar",
                    "organizer": "RISTEK",
                    "attendance_mode": "offline",
                    "fee_type": "gratis",
                    "benefits": ["Ilmu"],
                }
            ),
            content_type="application/json",
        ).json()
        self.assertFalse(workshop["is_competitive"])

        # Tidak boleh buat Team Room untuk Workshop/Seminar/Events -> 400
        bad_room = self.client.post(
            "/api/rooms",
            data=json.dumps({"title": "Tim Workshop", "opportunity_id": workshop["id"], "slots_total": 3}),
            content_type="application/json",
        )
        self.assertEqual(bad_room.status_code, 400)

        # Filter ?mode=offline&fee=gratis hanya mengembalikan workshop
        filtered = self.client.get("/api/opportunities?mode=offline&fee=gratis").json()["results"]
        self.assertEqual([o["id"] for o in filtered], [workshop["id"]])

        # Unique view tracking: Sindi klik 2x tetap 1, Ghali klik -> jadi 2
        v1 = self.client.post(f"/api/opportunities/{lomba['id']}/view").json()
        v2 = self.client.post(f"/api/opportunities/{lomba['id']}/view").json()
        self.assertEqual(v1["viewsCount"], 1)
        self.assertEqual(v2["viewsCount"], 1)

        self.client.force_login(self.member)
        v3 = self.client.post(f"/api/opportunities/{lomba['id']}/view").json()
        self.assertEqual(v3["viewsCount"], 2)

        # Sort ?sort=popular menempatkan lomba (2 unique views) di urutan pertama
        popular = self.client.get("/api/opportunities?sort=popular").json()["results"]
        self.assertEqual(popular[0]["id"], lomba["id"])

        # Interested count untuk Workshop terintegrasi dari jumlah user yang save
        self.sindi_prof.saved_ids = [str(workshop["id"])]
        self.sindi_prof.save(update_fields=["saved_ids"])
        self.member_prof.saved_ids = [str(workshop["id"])]
        self.member_prof.save(update_fields=["saved_ids"])

        w_detail = self.client.get(f"/api/opportunities/{workshop['id']}").json()
        self.assertEqual(w_detail["interestedCount"], 2)

    def test_deadline_extension_reopens_closed_opportunity_and_room_includes_member_photos(self):
        from datetime import timedelta
        from django.utils import timezone

        self.client.force_login(self.sindi)
        past_dl = (timezone.now() - timedelta(days=2)).isoformat()
        opp = self.client.post(
            "/api/opportunities",
            data=json.dumps(
                {
                    "title": "Lomba Perpanjangan Tenggat",
                    "category": "Lomba & Kompetisi",
                    "organizer": "UI",
                    "deadline": past_dl,
                }
            ),
            content_type="application/json",
        ).json()
        # Trigger auto-close via list endpoint
        self.client.get("/api/opportunities")
        # Extend deadline via PATCH -> status should reopen to published
        future_dl = (timezone.now() + timedelta(days=10)).isoformat()
        patched = self.client.patch(
            f"/api/opportunities/{opp['id']}",
            data=json.dumps({"deadline": future_dl}),
            content_type="application/json",
        )
        self.assertEqual(patched.status_code, 200)
        self.assertEqual(patched.json()["status"], "published")
        self.assertTrue(patched.json()["is_active"])

        # Room serialization includes member_profiles with photoUrl and invite includes leader_photo_url
        self.sindi_prof.photo_url = "https://example.com/sindi.jpg"
        self.sindi_prof.save(update_fields=["photo_url"])
        room = self.client.post(
            "/api/rooms",
            data=json.dumps({"title": "Tim Foto", "opportunity_id": opp["id"], "slots_total": 4}),
            content_type="application/json",
        ).json()
        self.assertEqual(room["leaderPhotoUrl"], "https://example.com/sindi.jpg")
        self.assertTrue(len(room["member_profiles"]) >= 1)
        self.assertEqual(room["member_profiles"][0]["photoUrl"], "https://example.com/sindi.jpg")

        inv = self.client.post(
            f"/api/rooms/{room['id']}/invite",
            data=json.dumps({"email": self.member.email}),
            content_type="application/json",
        ).json()
        self.assertEqual(inv["leader_photo_url"], "https://example.com/sindi.jpg")


class AdminOnlyAccountIsolationTests(TestCase):
    def setUp(self):
        self.student, self.student_prof = _create_student(
            email="mahasiswa@ui.ac.id",
            name="Mahasiswa UI",
            major="Sistem Informasi",
            interests=["Lomba & Kompetisi"],
            skills=["Python"],
        )
        self.friend, self.friend_prof = _create_student(
            email="teman@ui.ac.id",
            name="Teman UI",
            major="Ilmu Komputer",
            interests=["Lomba & Kompetisi"],
            skills=["Figma"],
        )
        self.superuser = User.objects.create_superuser(
            username="ghali",
            email="ghali@gmail.com",
            password="adminpassword123",
        )

    def test_superuser_admin_session_does_not_auto_create_student_profile(self):
        self.client.force_login(self.superuser)

        me_res = self.client.get("/api/auth/me")
        self.assertEqual(me_res.status_code, 200)
        self.assertFalse(me_res.json()["authenticated"])
        self.assertIsNone(me_res.json()["user"])
        self.assertFalse(StudentProfile.objects.filter(user=self.superuser).exists())

        boot_res = self.client.get("/api/bootstrap")
        self.assertEqual(boot_res.status_code, 200)
        self.assertIsNone(boot_res.json()["savedProfile"])

        sync_res = self.client.post(
            "/api/user/sync",
            data=json.dumps({"user": {"name": "Ghali Admin"}}),
            content_type="application/json",
        )
        self.assertEqual(sync_res.status_code, 403)
        self.assertFalse(StudentProfile.objects.filter(user=self.superuser).exists())

    def test_legacy_superuser_profile_hidden_from_discover_match_friends_and_profile(self):
        # Simulasikan akun superuser lama yang sempat terlanjur punya StudentProfile & pending Friendship
        StudentProfile.objects.create(
            user=self.superuser,
            name="Ghalindra Arkan Zia",
            univ="Universitas Indonesia",
            major="Sistem Informasi",
            interests=["Lomba & Kompetisi"],
            skills=["UI/UX"],
            auth_provider="sso_ui",
        )
        Friendship.objects.create(
            from_user=self.superuser,
            to_user=self.friend,
            status=Friendship.Status.PENDING,
        )
        Friendship.objects.create(
            from_user=self.student,
            to_user=self.friend,
            status=Friendship.Status.PENDING,
        )

        # Tetap dianggap bukan akun mahasiswa di /api/auth/me
        self.client.force_login(self.superuser)
        self.assertFalse(self.client.get("/api/auth/me").json()["authenticated"])
        self.assertEqual(self.client.get("/api/friends/").status_code, 403)
        self.assertEqual(self.client.get("/api/match").status_code, 403)

        # Dari sisi mahasiswa lain: superuser tidak muncul di Discover, Smart Match, Friends, maupun Profile
        self.client.force_login(self.friend)
        discover_emails = [u["email"] for u in self.client.get("/api/users/discover").json()["results"]]
        self.assertNotIn("ghali@gmail.com", discover_emails)
        self.assertIn("mahasiswa@ui.ac.id", discover_emails)

        match_emails = [u["email"] for u in self.client.get("/api/match").json()["results"]]
        self.assertNotIn("ghali@gmail.com", match_emails)
        self.assertIn("mahasiswa@ui.ac.id", match_emails)

        friends_data = self.client.get("/api/friends/").json()
        pending_emails = [req["from_user"]["email"] for req in friends_data["pending_requests"]]
        self.assertNotIn("ghali@gmail.com", pending_emails)
        self.assertIn("mahasiswa@ui.ac.id", pending_emails)

        add_admin_res = self.client.post(
            "/api/friends/request/",
            data=json.dumps({"user_id": self.superuser.id}),
            content_type="application/json",
        )
        self.assertEqual(add_admin_res.status_code, 404)

        prof_res = self.client.get("/api/users/profile?email=ghali@gmail.com")
        self.assertEqual(prof_res.status_code, 404)

    def test_sso_ui_student_promoted_to_staff_still_works_as_student(self):
        self.student.is_staff = True
        self.student.save(update_fields=["is_staff"])

        self.client.force_login(self.student)
        me_res = self.client.get("/api/auth/me")
        self.assertEqual(me_res.status_code, 200)
        self.assertTrue(me_res.json()["authenticated"])
        self.assertEqual(me_res.json()["user"]["email"], "mahasiswa@ui.ac.id")

        self.client.force_login(self.friend)
        discover_emails = [u["email"] for u in self.client.get("/api/users/discover").json()["results"]]
        self.assertIn("mahasiswa@ui.ac.id", discover_emails)


class SupabasePoolerAndProfileCustomizationTests(TestCase):
    def setUp(self):
        self.alice, self.alice_prof = _create_student(
            email="alice.prof@ui.ac.id",
            name="Alice UI",
            major="Sistem Informasi",
            interests=["Lomba & Kompetisi"],
            skills=["Python"],
        )
        self.bob, self.bob_prof = _create_student(
            email="bob.prof@ui.ac.id",
            name="Bob UI",
            major="Ilmu Komputer",
            interests=["Lomba & Kompetisi"],
            skills=["Figma"],
        )

    def test_supabase_pooler_database_options_and_sqlite_fallback(self):
        from config.settings import _apply_postgres_pooler_options, build_database_config

        tx = _apply_postgres_pooler_options(
            {
                "ENGINE": "django.db.backends.postgresql",
                "NAME": "postgres",
                "HOST": "aws-0-ap-southeast-1.pooler.supabase.com",
                "PORT": 6543,
                "CONN_MAX_AGE": 600,
                "OPTIONS": {"pgbouncer": "true"},
            },
            is_vercel=True,
        )
        self.assertEqual(tx["CONN_MAX_AGE"], 0)
        self.assertTrue(tx["DISABLE_SERVER_SIDE_CURSORS"])
        self.assertNotIn("pgbouncer", tx["OPTIONS"])
        self.assertIsNone(tx["OPTIONS"]["prepare_threshold"])
        self.assertEqual(tx["OPTIONS"]["sslmode"], "require")

        sess = _apply_postgres_pooler_options(
            {
                "ENGINE": "django.db.backends.postgresql",
                "NAME": "postgres",
                "HOST": "aws-0-ap-southeast-1.pooler.supabase.com",
                "PORT": 5432,
                "CONN_MAX_AGE": 600,
            },
            is_vercel=False,
        )
        self.assertEqual(sess["CONN_MAX_AGE"], 0)
        self.assertTrue(sess["DISABLE_SERVER_SIDE_CURSORS"])
        self.assertIsNone(sess["OPTIONS"]["prepare_threshold"])
        self.assertEqual(sess["OPTIONS"]["sslmode"], "require")

        sq = build_database_config("", is_vercel=False, debug=True)
        self.assertEqual(sq["ENGINE"], "django.db.backends.sqlite3")

    def test_profile_customization_persists_across_sync_me_discover_match_and_profile(self):
        self.client.force_login(self.alice)
        sync_res = self.client.post(
            "/api/user/sync",
            data=json.dumps(
                {
                    "user": {
                        "name": "Alice UI",
                        "univ": "Universitas Indonesia",
                        "major": "Sistem Informasi",
                        "batch": "2024",
                        "bio": "Antusias hackathon & product engineering.",
                        "avatarAccent": "violet",
                        "avatarFrame": "rounded",
                        "photoUrl": "https://example.com/alice-crop.jpg",
                        "photoOriginalUrl": "https://example.com/alice-orig.jpg",
                        "links": {
                            "github": "github.com/alice-ui",
                            "linkedin": "https://linkedin.com/in/alice-ui",
                            "portfolio": "javascript:alert(1)",
                        },
                    }
                }
            ),
            content_type="application/json",
        )
        self.assertEqual(sync_res.status_code, 200)
        synced = sync_res.json()["user"]
        self.assertEqual(synced["bio"], "Antusias hackathon & product engineering.")
        self.assertEqual(synced["avatarAccent"], "violet")
        self.assertEqual(synced["avatarFrame"], "rounded")
        self.assertEqual(synced["photoOriginalUrl"], "https://example.com/alice-orig.jpg")
        self.assertEqual(synced["links"]["github"], "https://github.com/alice-ui")
        self.assertEqual(synced["links"]["linkedin"], "https://linkedin.com/in/alice-ui")
        self.assertEqual(synced["links"]["portfolio"], "")

        me_user = self.client.get("/api/auth/me").json()["user"]
        self.assertEqual(me_user["avatarAccent"], "violet")
        self.assertEqual(me_user["avatarFrame"], "rounded")
        self.assertEqual(me_user["bio"], "Antusias hackathon & product engineering.")

        self.client.force_login(self.bob)
        discover = self.client.get("/api/users/discover?q=alice").json()["results"]
        self.assertEqual(len(discover), 1)
        self.assertEqual(discover[0]["avatarAccent"], "violet")
        self.assertEqual(discover[0]["avatarFrame"], "rounded")
        self.assertEqual(discover[0]["links"]["github"], "https://github.com/alice-ui")

        match_res = self.client.get("/api/match?q=alice").json()["results"]
        self.assertEqual(len(match_res), 1)
        self.assertEqual(match_res[0]["bio"], "Antusias hackathon & product engineering.")

        prof_res = self.client.get("/api/users/profile?email=alice.prof@ui.ac.id").json()["user"]
        self.assertEqual(prof_res["avatarAccent"], "violet")
        self.assertEqual(prof_res["avatarFrame"], "rounded")

    def test_friend_remove_compat_and_auth_config_realtime_ws_flag(self):
        cfg = self.client.get("/api/auth/config").json()
        self.assertFalse(cfg["realtimeWs"])

        Friendship.objects.create(
            from_user=self.alice,
            to_user=self.bob,
            status=Friendship.Status.ACCEPTED,
        )
        self.client.force_login(self.alice)
        rm = self.client.post(
            "/api/friends/remove",
            data=json.dumps({"friendKey": self.bob.email}),
            content_type="application/json",
        )
        self.assertEqual(rm.status_code, 200)
        self.assertTrue(rm.json()["ok"])
        self.assertFalse(Friendship.objects.filter(from_user=self.alice, to_user=self.bob).exists())


class CatalogSeedAndFallbackRoomLinkTests(TestCase):
    def setUp(self):
        self.leader, self.leader_prof = _create_student(
            email="ketua.seed@ui.ac.id",
            name="Ketua Seed",
            major="Sistem Informasi",
        )

    def test_seed_opportunities_is_idempotent_and_respects_only_if_unseeded(self):
        from django.core.management import call_command

        self.assertEqual(Opportunity.objects.count(), 0)
        call_command("seed_opportunities", "--only-if-unseeded")
        self.assertEqual(Opportunity.objects.count(), 18)

        # Menjalankan ulang tidak menduplikasi data
        call_command("seed_opportunities")
        self.assertEqual(Opportunity.objects.count(), 18)

        # Jika admin sengaja menghapus 1 item, --only-if-unseeded tidak menghidupkannya kembali
        Opportunity.objects.first().delete()
        self.assertEqual(Opportunity.objects.count(), 17)
        call_command("seed_opportunities", "--only-if-unseeded")
        self.assertEqual(Opportunity.objects.count(), 17)

    def test_room_creation_on_seeded_and_fallback_opp_links_to_explore(self):
        self.client.force_login(self.leader)

        # Kasus 1: kirim oppId fallback 'opp-1' saat DB masih kosong -> otomatis buat Opportunity nyata & tautkan
        res = self.client.post(
            "/api/rooms",
            data=json.dumps(
                {
                    "oppId": "opp-1",
                    "title": "Tim GEMASTIK UI",
                    "needed_roles": ["Backend", "UI/UX"],
                    "slots_total": 4,
                }
            ),
            content_type="application/json",
        )
        self.assertEqual(res.status_code, 201)
        room = res.json()
        self.assertIsNotNone(room["opportunity_id"])

        # Harus langsung terlihat di GET /api/opportunities pada roomOpeners kartu Explore
        opps = self.client.get("/api/opportunities").json()["results"]
        matched = [o for o in opps if o["id"] == room["opportunity_id"]]
        self.assertEqual(len(matched), 1)
        self.assertEqual(len(matched[0]["roomOpeners"]), 1)
        self.assertEqual(matched[0]["roomOpeners"][0]["email"], self.leader.email)

        # Kasus 2: oppId fallback kategori non-kompetitif ('opp-3' Workshop) tetap ditolak 400
        bad = self.client.post(
            "/api/rooms",
            data=json.dumps(
                {
                    "oppId": "opp-3",
                    "title": "Room Workshop Ilegal",
                    "slots_total": 3,
                }
            ),
            content_type="application/json",
        )
        self.assertEqual(bad.status_code, 400)


class SmartMatchAutoFriendRoomTests(TestCase):
    def setUp(self):
        self.inviter, _ = _create_student(
            "inviter.sm@ui.ac.id",
            "Raka Pengajak",
            univ="Universitas Indonesia",
            major="Sistem Informasi",
            interests=["Lomba & Kompetisi"],
            skills=["Python", "Django"],
        )
        self.accepter, _ = _create_student(
            "accepter.sm@itb.ac.id",
            "Dina Penerima",
            univ="ITB",
            major="Informatika",
            interests=["Lomba & Kompetisi"],
            skills=["Figma", "React"],
        )

    def test_incoming_invite_detection_and_reverse_invite_blocked_409(self):
        self.client.force_login(self.inviter)
        send_res = self.client.post(
            "/api/match/invite",
            data=json.dumps(
                {
                    "user_id": self.accepter.id,
                    "category": "Lomba & Kompetisi",
                    "message": "Yuk satu tim lomba!",
                }
            ),
            content_type="application/json",
        )
        self.assertEqual(send_res.status_code, 201)
        invite_id = send_res.json()["invite"]["id"]

        # Di sisi penerima, GET /api/match langsung menandai incoming_match_invite_*
        self.client.force_login(self.accepter)
        match_res = self.client.get("/api/match")
        self.assertEqual(match_res.status_code, 200)
        cand = next(r for r in match_res.json()["results"] if r["email"] == self.inviter.email)
        self.assertEqual(cand["incoming_match_invite_status"], "pending")
        self.assertEqual(cand["incoming_match_invite_id"], invite_id)
        self.assertEqual(cand["match_invite_status"], "none")

        # Penerima tidak boleh mengirim ajakan balik terpisah (harus ditolak HTTP 409)
        rev_res = self.client.post(
            "/api/match/invite",
            data=json.dumps({"user_id": self.inviter.id}),
            content_type="application/json",
        )
        self.assertEqual(rev_res.status_code, 409)
        self.assertEqual(rev_res.json()["incoming_match_invite_id"], invite_id)
        self.assertEqual(
            MatchInvite.objects.filter(from_user=self.accepter, to_user=self.inviter).count(),
            0,
        )

    def test_accept_when_not_friends_auto_adds_friend_creates_room_and_clears_reverse(self):
        forward_inv = MatchInvite.objects.create(
            from_user=self.inviter,
            to_user=self.accepter,
            category="Lomba & Kompetisi",
            message="Gas ikut GEMASTIK bareng!",
            status=MatchInvite.Status.PENDING,
        )
        # Simulasikan ajakan pending arah sebaliknya (legacy/race) agar ikut terselesaikan
        reverse_inv = MatchInvite.objects.create(
            from_user=self.accepter,
            to_user=self.inviter,
            category="Lomba & Kompetisi",
            message="Ayo kolaborasi juga!",
            status=MatchInvite.Status.PENDING,
        )

        self.client.force_login(self.accepter)
        res = self.client.post(
            f"/api/match/invites/{forward_inv.id}/respond",
            data=json.dumps({"action": "accept"}),
            content_type="application/json",
        )
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertTrue(body["ok"])
        self.assertEqual(body["status"], "accepted")
        self.assertTrue(body["friendAdded"])
        self.assertEqual(body["invite"]["status"], "accepted")

        # Kedua MatchInvite (maju & balik) berubah menjadi accepted
        forward_inv.refresh_from_db()
        reverse_inv.refresh_from_db()
        self.assertEqual(forward_inv.status, MatchInvite.Status.ACCEPTED)
        self.assertEqual(reverse_inv.status, MatchInvite.Status.ACCEPTED)
        self.assertIsNotNone(reverse_inv.responded_at)

        # Pertemanan otomatis aktif
        self.assertTrue(
            Friendship.objects.filter(
                from_user=self.inviter,
                to_user=self.accepter,
                status=Friendship.Status.ACCEPTED,
            ).exists()
        )

        # Room baru & pesan sistem pembuka otomatis dibuat dan dikembalikan di JSON
        self.assertIn("room", body)
        self.assertIn("messages", body)
        room_data = body["room"]
        self.assertEqual(room_data["slots_filled"], 2)
        self.assertTrue(room_data["chat_open"])
        self.assertTrue(room_data["chatOpen"])
        self.assertEqual(room_data["leader_email"], self.inviter.email)
        self.assertEqual(set(room_data["member_emails"]), {self.inviter.email, self.accepter.email})

        room_obj = Room.objects.get(pk=room_data["id"])
        self.assertEqual(room_obj.slots_filled, 2)
        self.assertTrue(room_obj.chat_open)
        self.assertEqual(set(room_obj.members.values_list("id", flat=True)), {self.inviter.id, self.accepter.id})

        self.assertEqual(len(body["messages"]), 1)
        self.assertEqual(body["messages"][0]["sender_email"], "system")
        self.assertTrue(body["messages"][0]["isSystem"])
        self.assertEqual(RoomMessage.objects.filter(room=room_obj).count(), 1)

        # Pesan sistem juga tetap ditandai isSystem=True saat dimuat ulang via endpoint chat room
        msgs_res = self.client.get(f"/api/rooms/{room_obj.id}/messages")
        self.assertEqual(msgs_res.status_code, 200)
        self.assertEqual(msgs_res.json()["count"], 1)
        self.assertTrue(msgs_res.json()["results"][0]["isSystem"])

        # Notifikasi match_accepted tersimpan untuk pengajak
        self.assertTrue(
            Notification.objects.filter(
                recipient_email=self.inviter.email,
                notif_type="match_accepted",
            ).exists()
        )

        # Status kandidat di GET /api/match sudah tidak pending & langsung berteman
        post_match = self.client.get("/api/match").json()["results"]
        cand = next(r for r in post_match if r["email"] == self.inviter.email)
        self.assertEqual(cand["incoming_match_invite_status"], "none")
        self.assertEqual(cand["match_invite_status"], "accepted")
        self.assertEqual(cand["friend_status"], "accepted")

    def test_accept_when_already_friends_sets_friend_added_false_and_creates_room(self):
        Friendship.objects.create(
            from_user=self.accepter,
            to_user=self.inviter,
            status=Friendship.Status.ACCEPTED,
        )
        inv = MatchInvite.objects.create(
            from_user=self.inviter,
            to_user=self.accepter,
            message="Yuk bikin tim baru!",
            status=MatchInvite.Status.PENDING,
        )

        self.client.force_login(self.accepter)
        res = self.client.post(
            f"/api/match/invites/{inv.id}/respond",
            data=json.dumps({"action": "accept"}),
            content_type="application/json",
        )
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertFalse(body["friendAdded"])
        self.assertEqual(Friendship.objects.count(), 1)
        self.assertIn("room", body)
        self.assertEqual(body["room"]["slots_filled"], 2)
        self.assertTrue(body["room"]["chat_open"])
        self.assertEqual(len(body["messages"]), 1)
        self.assertNotIn("otomatis berteman", body["messages"][0]["content"])
        self.assertTrue(
            Notification.objects.filter(
                recipient_email=self.inviter.email,
                notif_type="match_accepted",
            ).exists()
        )

    def test_accept_upgrades_pending_friendship_without_leaving_duplicates(self):
        Friendship.objects.create(
            from_user=self.inviter,
            to_user=self.accepter,
            status=Friendship.Status.REJECTED,
        )
        Friendship.objects.create(
            from_user=self.accepter,
            to_user=self.inviter,
            status=Friendship.Status.PENDING,
        )
        inv = MatchInvite.objects.create(
            from_user=self.inviter,
            to_user=self.accepter,
            status=MatchInvite.Status.PENDING,
        )

        self.client.force_login(self.accepter)
        res = self.client.post(
            f"/api/match/invites/{inv.id}/respond",
            data=json.dumps({"action": "accept"}),
            content_type="application/json",
        )
        self.assertEqual(res.status_code, 200)
        self.assertTrue(res.json()["friendAdded"])
        self.assertEqual(Friendship.objects.filter(status=Friendship.Status.ACCEPTED).count(), 1)
        self.assertEqual(Friendship.objects.filter(status=Friendship.Status.PENDING).count(), 0)
        friends_data = self.client.get("/api/friends/").json()
        self.assertEqual(len(friends_data["friends"]), 1)
        self.assertEqual(len(friends_data["pending_requests"]), 0)
        self.assertEqual(len(friends_data["sent_requests"]), 0)

    def test_decline_match_invite_does_not_add_friend_or_create_room(self):
        inv = MatchInvite.objects.create(
            from_user=self.inviter,
            to_user=self.accepter,
            message="Boleh gabung tim?",
            status=MatchInvite.Status.PENDING,
        )

        self.client.force_login(self.accepter)
        res = self.client.post(
            f"/api/match/invites/{inv.id}/respond",
            data=json.dumps({"action": "decline"}),
            content_type="application/json",
        )
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertEqual(body["status"], "declined")
        self.assertFalse(body["friendAdded"])
        self.assertNotIn("room", body)
        self.assertNotIn("messages", body)
        self.assertEqual(Friendship.objects.count(), 0)
        self.assertEqual(Room.objects.count(), 0)
        self.assertTrue(
            Notification.objects.filter(
                recipient_email=self.inviter.email,
                notif_type="match_rejected",
            ).exists()
        )







