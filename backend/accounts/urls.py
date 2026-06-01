from django.urls import path
from .views import RegisterView, CurrentUserView, change_password, login_view

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', login_view, name='login'),  # Changed this line
    path('me/', CurrentUserView.as_view(), name='current-user'),
    path('change-password/', change_password, name='change-password'),
]