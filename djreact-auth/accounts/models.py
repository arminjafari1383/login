from django.contrib.auth.models import AbstractUser, Group, Permission
from django.db import models
from django.conf import settings

class User(AbstractUser):
    phone = models.CharField(max_length=11, unique=True)

    # رفع تداخل reverse accessor با auth.User
    groups = models.ManyToManyField(
        Group,
        blank=True,
        related_name="accounts_users",
        related_query_name="accounts_user",
    )
    user_permissions = models.ManyToManyField(
        Permission,
        blank=True,
        related_name="accounts_users_permissions",
        related_query_name="accounts_user_permission",
    )

    def __str__(self):
        return self.username

class Document(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="documents")
    file = models.FileField(upload_to="pdfs/")
    original_name = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.original_name or self.file.name}"