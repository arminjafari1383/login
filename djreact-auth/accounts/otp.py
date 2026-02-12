import secrets
import time
from django.core.cache import cache
from django.conf import settings

OTP_TTL_SECONDS = 120  # عمر کد: ۲ دقیقه
RESET_TOKEN_TTL_SECONDS = 300  # عمر توکن ریست: ۵ دقیقه
MAX_SEND_PER_10MIN = 3
MAX_VERIFY_ATTEMPTS = 5

def _key(prefix: str, phone: str) -> str:
    return f"pwd:{prefix}:{phone}"

def can_send(phone: str) -> bool:
    k = _key("sendcount", phone)
    count = cache.get(k) or 0
    return count < MAX_SEND_PER_10MIN

def mark_send(phone: str):
    k = _key("sendcount", phone)
    count = cache.get(k) or 0
    # پنجره ۱۰ دقیقه
    cache.set(k, count + 1, timeout=600)

def set_otp(phone: str, code: str):
    cache.set(_key("otp", phone), code, timeout=OTP_TTL_SECONDS)
    cache.set(_key("attempts", phone), 0, timeout=OTP_TTL_SECONDS)

def verify_otp(phone: str, code: str) -> bool:
    otp = cache.get(_key("otp", phone))
    if not otp:
        return False

    attempts_key = _key("attempts", phone)
    attempts = cache.get(attempts_key) or 0
    if attempts >= MAX_VERIFY_ATTEMPTS:
        return False

    if str(code) != str(otp):
        cache.set(attempts_key, attempts + 1, timeout=OTP_TTL_SECONDS)
        return False

    # درست بود → OTP مصرف شود
    cache.delete(_key("otp", phone))
    cache.delete(_key("attempts", phone))
    return True

def issue_reset_token(phone: str) -> str:
    token = secrets.token_urlsafe(32)
    cache.set(_key("rtoken", phone), token, timeout=RESET_TOKEN_TTL_SECONDS)
    return token

def validate_reset_token(phone: str, token: str) -> bool:
    saved = cache.get(_key("rtoken", phone))
    return bool(saved and secrets.compare_digest(saved, token))

def consume_reset_token(phone: str):
    cache.delete(_key("rtoken", phone))

def generate_code() -> str:
    # کد 5 یا 6 رقمی
    return f"{secrets.randbelow(900000) + 100000}"
