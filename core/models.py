from django.conf import settings
from django.db import models
from django.utils import timezone

class Friendship(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        ACCEPTED = "accepted", "Accepted"
        REJECTED = "rejected", "Rejected"

    from_user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="sent_friend_requests",
    )
    to_user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="received_friend_requests",
    )
    status = models.CharField(
        max_length=16,
        choices=Status.choices,
        default=Status.PENDING,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ("from_user", "to_user")

    def __str__(self):
        return f"{self.from_user} -> {self.to_user} ({self.status})"

    
class Opportunity(models.Model):
    CATEGORY_CHOICES = [
        ("competition", "Kompetisi"),
        ("scholarship", "Beasiswa"),
        ("internship", "Magang"),
        ("event", "Event / Seminar"),
        ("organization", "Organisasi / Kepanitiaan"),
        ("other", "Lainnya"),
    ]

    STATUS_CHOICES = [
        ("draft", "Draft"),
        ("pending_review", "Pending Review"),
        ("published", "Published"),
        ("rejected", "Rejected"),
        ("closed", "Closed"),
    ]

    ATTENDANCE_CHOICES = [
        ("online", "Online"),
        ("offline", "Offline"),
        ("hybrid", "Hybrid"),
    ]

    FEE_CHOICES = [
        ("gratis", "Gratis"),
        ("berbayar", "Berbayar"),
    ]

    title = models.CharField(max_length=200)
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES, default="competition")
    organizer = models.CharField(max_length=150, blank=True)
    summary = models.TextField(blank=True)
    description = models.TextField(blank=True)
    format = models.CharField(max_length=100, blank=True)
    attendance_mode = models.CharField(max_length=20, choices=ATTENDANCE_CHOICES, blank=True, default="")
    fee_type = models.CharField(max_length=20, choices=FEE_CHOICES, blank=True, default="")
    benefits = models.JSONField(default=list, blank=True)
    registration_url = models.URLField(max_length=500, blank=True, default="")
    viewed_by = models.JSONField(default=list, blank=True)
    deadline = models.DateTimeField(null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="published")

    # Identitas pembuat info (mendukung User Django maupun email mentah saat transisi)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="opportunities",
    )
    created_by_email = models.EmailField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    @property
    def is_expired(self):
        if self.deadline is None:
            return False
        return timezone.now() > self.deadline

    def __str__(self):
        return f"{self.title} ({self.status})"


class Room(models.Model):
    STATUS_CHOICES = [
        ("open", "Open"),
        ("closed", "Closed"),
    ]

    opportunity = models.ForeignKey(
        Opportunity,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="rooms",
    )
    title = models.CharField(max_length=150)
    description = models.TextField(blank=True)
    needed_roles = models.JSONField(default=list, blank=True)
    slots_total = models.PositiveIntegerField(default=4)
    slots_filled = models.PositiveIntegerField(default=1)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="open")
    chat_open = models.BooleanField(default=True)

    leader = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="led_rooms",
    )
    leader_email = models.EmailField(blank=True)
    members = models.ManyToManyField(
        settings.AUTH_USER_MODEL,
        related_name="joined_rooms",
        blank=True,
    )
    member_emails = models.JSONField(default=list, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title


class RoomInvite(models.Model):
    INVITE_STATUS = [
        ("pending", "Pending"),
        ("accepted", "Accepted"),
        ("declined", "Declined"),
    ]

    room = models.ForeignKey(Room, on_delete=models.CASCADE, related_name="invites")
    invited_email = models.EmailField()
    invited_by_email = models.EmailField(blank=True)
    status = models.CharField(max_length=20, choices=INVITE_STATUS, default="pending")
    created_at = models.DateTimeField(auto_now_add=True)
    responded_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        unique_together = ("room", "invited_email")

    def __str__(self):
        return f"{self.invited_email} -> {self.room.title} ({self.status})"

class RoomJoinRequest(models.Model):
    REQUEST_STATUS = [
        ("pending", "Pending"),
        ("accepted", "Accepted"),
        ("rejected", "Rejected"),
    ]

    room = models.ForeignKey(Room, on_delete=models.CASCADE, related_name="join_requests")
    requester_email = models.EmailField()
    requester_name = models.CharField(max_length=120, blank=True)
    desired_role = models.CharField(max_length=100, blank=True)
    letter = models.TextField()
    status = models.CharField(max_length=20, choices=REQUEST_STATUS, default="pending")
    created_at = models.DateTimeField(auto_now_add=True)
    responded_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        unique_together = ("room", "requester_email")

    def __str__(self):
        return f"{self.requester_email} -> {self.room.title} ({self.status})"

class RoomMessage(models.Model):
    room = models.ForeignKey(Room, on_delete=models.CASCADE, related_name="messages")
    sender_email = models.EmailField()
    sender_name = models.CharField(max_length=120, blank=True)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"[{self.room.title}] {self.sender_email}: {self.content[:30]}"

class DirectMessage(models.Model):
    sender_email = models.EmailField(db_index=True)
    sender_name = models.CharField(max_length=120, blank=True)
    recipient_email = models.EmailField(db_index=True)
    content = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["created_at", "id"]

    def __str__(self):
        return f"DM {self.sender_email} -> {self.recipient_email}: {self.content[:30]}"

class Notification(models.Model):
    NOTIF_TYPE_CHOICES = [
        ("join_request", "Join Request"),
        ("request_accepted", "Request Accepted"),
        ("request_rejected", "Request Rejected"),
        ("room_invite", "Room Invite"),
        ("friend_request", "Friend Request"),
        ("match_invite", "Match Invite"),
        ("match_accepted", "Match Accepted"),
        ("match_rejected", "Match Rejected"),
        ("direct_message", "Direct Message"),
        ("general", "General"),
    ]

    recipient_email = models.EmailField(db_index=True)
    notif_type = models.CharField(max_length=30, choices=NOTIF_TYPE_CHOICES, default="general")
    title = models.CharField(max_length=150)
    body = models.TextField(blank=True)
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"To {self.recipient_email}: {self.title}"


class StudentProfile(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="student_profile",
    )
    google_sub = models.CharField(max_length=128, unique=True, null=True, blank=True)
    name = models.CharField(max_length=150)
    univ = models.CharField(max_length=150, blank=True, default="")
    major = models.CharField(max_length=150, blank=True, default="")
    batch = models.CharField(max_length=20, blank=True, default="2024")
    bio = models.TextField(blank=True, default="")
    photo_url = models.TextField(blank=True, default="")
    photo_original_url = models.TextField(blank=True, default="")
    avatar_accent = models.CharField(max_length=20, blank=True, default="indigo")
    avatar_frame = models.CharField(max_length=20, blank=True, default="circle")
    links = models.JSONField(default=dict, blank=True)
    interests = models.JSONField(default=list, blank=True)
    skills = models.JSONField(default=list, blank=True)
    achievements = models.JSONField(default=list, blank=True)
    saved_ids = models.JSONField(default=list, blank=True)
    onboarding_completed = models.BooleanField(default=False)
    auth_provider = models.CharField(max_length=30, default="google")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} ({self.user.email})"


class MatchInvite(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        ACCEPTED = "accepted", "Accepted"
        DECLINED = "declined", "Declined"

    from_user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="sent_match_invites",
    )
    to_user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="received_match_invites",
    )
    category = models.CharField(max_length=100, blank=True, default="")
    message = models.TextField(blank=True, default="")
    status = models.CharField(
        max_length=16,
        choices=Status.choices,
        default=Status.PENDING,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    responded_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"MatchInvite {self.from_user} -> {self.to_user} ({self.status})"


class Feedback(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="feedbacks",
    )
    name = models.CharField(max_length=120, default="Mahasiswa")
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"Feedback by {self.name}: {self.message[:40]}"