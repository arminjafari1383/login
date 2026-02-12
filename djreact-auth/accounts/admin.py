from django.contrib import admin
from django.utils.html import format_html
from django.contrib.auth.admin import UserAdmin
from .models import User, Document


# ---------------------
# Admin برای User
# ---------------------
@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ("id", "username", "email", "phone", "is_staff", "is_active")
    search_fields = ("username", "email", "phone")
    list_filter = ("is_staff", "is_active")


# ---------------------
# Admin برای Document
# ---------------------
@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "user",
        "user_phone",
        "original_name",
        "download_link",
        "created_at",
    )

    search_fields = (
        "user__username",
        "user__phone",
        "original_name",
    )

    list_filter = ("created_at",)
    ordering = ("-created_at",)
    readonly_fields = ("created_at",)

    def user_phone(self, obj):
        return obj.user.phone
    user_phone.short_description = "شماره موبایل"

    def download_link(self, obj):
        if obj.file:
            return format_html(
                '<a href="{}" target="_blank">دانلود</a>',
                obj.file.url
            )
        return "-"
    download_link.short_description = "فایل PDF"
