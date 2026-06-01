from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import EventViewSet, RSVPViewSet

router = DefaultRouter()
router.register('events', EventViewSet, basename='event')
router.register('rsvps', RSVPViewSet, basename='rsvp')

urlpatterns = router.urls