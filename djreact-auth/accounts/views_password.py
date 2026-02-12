from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from django.contrib.auth import get_user_model

from .sms import send_sms
from .otp import (
    can_send, mark_send, set_otp, verify_otp,
    issue_reset_token, validate_reset_token, consume_reset_token,
    generate_code
)

User = get_user_model()

class ForgotPasswordView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        phone = (request.data.get("phone") or "").strip()
        if not phone:
            return Response({"detail": "phone is required"}, status=400)

        # برای جلوگیری از لو رفتن اینکه این شماره وجود دارد یا نه:
        # پاسخ را همیشه یکسان بدهیم
        if not can_send(phone):
            return Response({"detail": "too many requests"}, status=429)

        code = generate_code()
        set_otp(phone, code)
        mark_send(phone)

        # پیامک (در عمل بهتره متن فارسی کوتاه و واضح باشه)
        send_sms(phone, f"کد بازیابی رمز شما: {code} (اعتبار: ۲ دقیقه)")

        return Response({"detail": "if the phone exists, otp sent"}, status=200)

class VerifyForgotCodeView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        phone = (request.data.get("phone") or "").strip()
        code = (request.data.get("code") or "").strip()
        if not phone or not code:
            return Response({"detail": "phone and code are required"}, status=400)

        if not verify_otp(phone, code):
            return Response({"detail": "invalid or expired code"}, status=400)

        token = issue_reset_token(phone)
        return Response({"reset_token": token}, status=200)

class ResetPasswordView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        phone = (request.data.get("phone") or "").strip()
        token = (request.data.get("reset_token") or "").strip()
        new_password = request.data.get("new_password") or ""

        if not phone or not token or not new_password:
            return Response({"detail": "phone, reset_token, new_password are required"}, status=400)

        if len(new_password) < 6:
            return Response({"detail": "password too short"}, status=400)

        if not validate_reset_token(phone, token):
            return Response({"detail": "invalid or expired reset_token"}, status=400)

        # اگر کاربر با phone پیدا نشد هم بهتره پاسخ کنترل‌شده بدیم
        try:
            user = User.objects.get(phone=phone)
        except User.DoesNotExist:
            return Response({"detail": "invalid request"}, status=400)

        user.set_password(new_password)
        user.save()
        consume_reset_token(phone)

        return Response({"detail": "password updated"}, status=200)
