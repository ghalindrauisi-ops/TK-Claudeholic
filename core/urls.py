from django.urls import path
from . import room_views, views

urlpatterns = [
    path("", views.home, name="home"),
    path("index.html", views.home, name="home_html"),
    path("ClaudeHolic.html", views.claudeholic, name="claudeholic_html"),
    path("claudeholic.html", views.claudeholic, name="claudeholic_html_lower"),
    path("claudeholic/", views.claudeholic, name="claudeholic"),
    path("api/auth/config", views.auth_config, name="auth_config"),
    path("api/auth/me", views.auth_me, name="auth_me"),
    path("api/auth/google", views.auth_google, name="auth_google"),
    path("api/auth/logout", views.auth_logout, name="auth_logout"),
    path("api/user/sync", views.user_sync, name="user_sync"),
    path("api/opportunities", views.opportunities_collection, name="opportunities_collection"),
    path("api/opportunities/<int:opp_id>", views.opportunity_detail, name="opportunity_detail"),
    path("api/rooms", room_views.rooms_collection, name="rooms_collection"),
    path("api/rooms/<int:room_id>", room_views.room_detail, name="room_detail"),
    path("api/rooms/<int:room_id>/leave", room_views.room_leave, name="room_leave"),
    path("api/rooms/<int:room_id>/kick", room_views.room_kick, name="room_kick"),
    path("api/rooms/<int:room_id>/invite", room_views.room_invite, name="room_invite"),
    path("api/invites", room_views.my_invites, name="my_invites"),
    path("api/invites/<int:invite_id>/respond", room_views.respond_invite, name="respond_invite"),
]