from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("api/opportunities", views.opportunities_collection, name="opportunities_collection"),
    path("api/opportunities/<int:opp_id>", views.opportunity_detail, name="opportunity_detail"),
]