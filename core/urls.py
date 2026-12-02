from django.urls import path
from . import room_views, views

urlpatterns = [
    path("", views.home, name="home"),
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