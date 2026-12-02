from django.urls import path
from . import views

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
]