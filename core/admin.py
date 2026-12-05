from django.contrib import admin

from .models import (
    DirectMessage,
    Feedback,
    Friendship,
    MatchInvite,
    Notification,
    Opportunity,
    Room,
    RoomInvite,
    RoomJoinRequest,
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


@admin.register(Friendship)
class FriendshipAdmin(admin.ModelAdmin):
    list_display = ("from_user", "to_user", "status", "created_at", "updated_at")
    list_filter = ("status",)
    search_fields = ("from_user__email", "to_user__email")


@admin.register(MatchInvite)
class MatchInviteAdmin(admin.ModelAdmin):
    list_display = ("from_user", "to_user", "category", "status", "created_at")
    list_filter = ("status",)
    search_fields = ("from_user__email", "to_user__email", "category")


@admin.register(Feedback)
class FeedbackAdmin(admin.ModelAdmin):
    list_display = ("name", "message", "user", "created_at")
    search_fields = ("name", "message")


admin.site.register(Room)
admin.site.register(RoomInvite)
admin.site.register(RoomJoinRequest)
admin.site.register(RoomMessage)
admin.site.register(DirectMessage)
admin.site.register(Notification)
