from rest_framework import serializers
from .models import Document

class DocumentUploadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Document
        fields = ("id", "file", "original_name", "created_at")
        read_only_fields = ("id", "created_at")

    def validate_file(self, f):
        # چک ساده: pdf و محدودیت حجم (مثلاً 10MB)
        if not f.name.lower().endswith(".pdf"):
            raise serializers.ValidationError("فقط فایل PDF مجاز است.")
        max_mb = 10
        if f.size > max_mb * 1024 * 1024:
            raise serializers.ValidationError(f"حداکثر حجم {max_mb}MB است.")
        return f

    def create(self, validated_data):
        request = self.context["request"]
        validated_data["user"] = request.user
        validated_data["original_name"] = validated_data["file"].name
        return super().create(validated_data)
