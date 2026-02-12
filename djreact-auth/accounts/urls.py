from django.urls import path
from .views import RegisterView, MeView
from .views_password import ForgotPasswordView, VerifyForgotCodeView, ResetPasswordView
from .views_docs import DocumentUploadView, MyDocumentsView

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("me/", MeView.as_view(), name="me"),
    path("password/forgot/", ForgotPasswordView.as_view()),
    path("password/verify/", VerifyForgotCodeView.as_view()),
    path("password/reset/", ResetPasswordView.as_view()),
    path("documents/upload/", DocumentUploadView.as_view()),
    path("documents/my/", MyDocumentsView.as_view()),
]
