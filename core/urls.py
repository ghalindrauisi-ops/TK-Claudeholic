from django.urls import path
from . import (
    chat_views,
    extra_views,
    join_views,
    match_views,
    notification_views,
    room_views,
    sso_ui,
    upload_views,
    views,
)

urlpatterns = [
    path("", views.home, name="home"),
    path("index.html", views.home, name="home_html"),
    path("ClaudeHolic.html", views.claudeholic, name="claudeholic_html"),
    path("claudeholic.html", views.claudeholic, name="claudeholic_html_lower"),
    path("claudeholic/", views.claudeholic, name="claudeholic"),
    path("privacy", extra_views.privacy_policy, name="privacy_policy"),
    path("privacy/", extra_views.privacy_policy, name="privacy_policy_slash"),
    path("terms", extra_views.terms_of_service, name="terms_of_service"),
    path("terms/", extra_views.terms_of_service, name="terms_of_service_slash"),
    # Autentikasi (SSO UI CAS 2.0 + Django Session)
    path("api/auth/config", views.auth_config, name="auth_config"),
    path("api/auth/sso/login", sso_ui.auth_sso_login, name="auth_sso_login"),
    path("api/auth/sso/callback", sso_ui.auth_sso_callback, name="auth_sso_callback"),
    path("api/auth/sso/logout", sso_ui.auth_sso_logout, name="auth_sso_logout"),
    path("api/auth/logout", views.auth_logout, name="auth_logout"),
    path("api/auth/me", views.auth_me, name="auth_me"),
    path("api/user/sync", views.user_sync, name="user_sync"),
    # Bootstrap & Feedback
    path("api/bootstrap", extra_views.api_bootstrap, name="api_bootstrap"),
    path("api/feedback", extra_views.api_feedback, name="api_feedback"),
    # Opportunities
    path("api/opportunities", views.opportunities_collection, name="opportunities_collection"),
    path("api/opportunities/<int:opp_id>", views.opportunity_detail, name="opportunity_detail"),
    # Team Rooms, Invites, & Join Requests
    path("api/rooms", room_views.rooms_collection, name="rooms_collection"),
    path("api/rooms/<int:room_id>", room_views.room_detail, name="room_detail"),
    path("api/rooms/<int:room_id>/leave", room_views.room_leave, name="room_leave"),
    path("api/rooms/<int:room_id>/kick", room_views.room_kick, name="room_kick"),
    path("api/rooms/<int:room_id>/invite", room_views.room_invite, name="room_invite"),
    path("api/rooms/<int:room_id>/chat-toggle", room_views.room_chat_toggle, name="room_chat_toggle"),
    path("api/invites", room_views.my_invites, name="my_invites"),
    path("api/invites/<int:invite_id>/respond", room_views.respond_invite, name="respond_invite"),
    path("api/rooms/<int:room_id>/join", join_views.room_join, name="room_join"),
    path("api/rooms/<int:room_id>/requests", join_views.room_requests, name="room_requests"),
    path("api/rooms/<int:room_id>/requests/<int:req_id>/decide", join_views.join_request_decide, name="join_request_decide"),
    path("api/join-requests/<int:req_id>/respond", join_views.join_request_respond, name="join_request_respond"),
    # Notifications & Chat (Room + DM)
    path("api/notifications", notification_views.notifications_list, name="notifications_list"),
    path("api/notifications/read", notification_views.notifications_read, name="notifications_read"),
    path("api/rooms/<int:room_id>/messages", chat_views.room_messages, name="room_messages"),
    path("api/dm/<str:partner_email>", chat_views.direct_messages, name="direct_messages"),
    path("api/chat/unread", extra_views.api_chat_unread, name="api_chat_unread"),
    path("api/friends/dm", extra_views.api_friends_dm_compat, name="api_friends_dm_compat"),
    # Friendship 2 Arah
    path("api/friends/", views.api_friends, name="api_friends"),
    path("api/friends/request/", views.api_friend_request, name="api_friend_request"),
    path("api/friends/<int:request_id>/accept/", views.api_friend_accept, name="api_friend_accept"),
    path("api/friends/<int:request_id>/reject/", views.api_friend_reject, name="api_friend_reject"),
    path("api/friends/<int:user_id>/remove/", views.api_friend_remove, name="api_friend_remove"),
    # Smart Teammate Matching & User Discovery
    path("api/match", match_views.api_match, name="api_match"),
    path("api/match/invite", match_views.api_match_invite, name="api_match_invite"),
    path("api/match/invites", match_views.api_match_invites_list, name="api_match_invites_list"),
    path("api/match/invites/<int:invite_id>/respond", match_views.api_match_invite_respond, name="api_match_invite_respond"),
    path("api/users/discover", match_views.api_users_discover, name="api_users_discover"),
    path("api/users/search", match_views.api_users_discover, name="api_users_search_alias"),
    # Upload Media (Avatar & Sertifikat)
    path("api/upload/avatar", upload_views.api_upload_avatar, name="api_upload_avatar"),
    path("api/upload/certificate", upload_views.api_upload_certificate, name="api_upload_certificate"),
]