from django.conf import settings

def send_sms(phone: str, message: str):
    provider = getattr(settings, "SMS_PROVIDER", "KAVENEGAR").upper()
    if provider == "MELIPAYAMAK":
        from melipayamak import Api  # نمونه رسمی ملی پیامک :contentReference[oaicite:2]{index=2}
        api = Api(settings.MELIPAYAMAK_USERNAME, settings.MELIPAYAMAK_PASSWORD)
        sms = api.sms()
        sms.send(phone, settings.SMS_SENDER, message)
        return

    raise ValueError("Unknown SMS_PROVIDER")
