from rest_framework import generics, permissions
from .models import Document
from .serializers_docs import DocumentUploadSerializer

class DocumentUploadView(generics.CreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = DocumentUploadSerializer
    queryset = Document.objects.all()

class MyDocumentsView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = DocumentUploadSerializer

    def get_queryset(self):
        return Document.objects.filter(user=self.request.user).order_by("-created_at")
