from django.contrib import admin

from .models import (
    Notification,
    Opportunity,
    Room,
    RoomInvite,
    RoomMessage,
    StudentProfile,
)


@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):
    list_display = ("name", "user", "univ", "major", "auth_provider", "onboarding_completed", "updated_at")
    search_fields = ("name", "user__email", "univ", "major")
    list_filter = ("auth_provider", "onboarding_completed")


@admin.register(Opportunity)
class OpportunityAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "organizer", "status", "deadline", "created_by_email")
    search_fields = ("title", "organizer", "created_by_email")
    list_filter = ("category", "status")


admin.site.register(Room)
admin.site.register(RoomInvite)
admin.site.register(RoomMessage)
admin.site.register(Notification)
