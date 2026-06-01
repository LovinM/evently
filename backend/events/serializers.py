# events/serializers.py
from rest_framework import serializers
from .models import Event, RSVP
from accounts.serializers import UserSerializer

class EventSerializer(serializers.ModelSerializer):
    organizer = UserSerializer(read_only=True)
    total_rsvps = serializers.SerializerMethodField()
    
    class Meta:
        model = Event
        fields = ['id', 'title', 'about', 'organizer', 'date', 'location', 
                  'category', 'image', 'price', 'created_at', 'total_rsvps']
        read_only_fields = ['id', 'organizer', 'created_at']
    
    def get_total_rsvps(self, obj):
        return obj.rsvps.filter(status='confirmed').count()

class RSVPSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    event = EventSerializer(read_only=True)
    
    class Meta:
        model = RSVP
        fields = ['id', 'user', 'event', 'status', 'created_at']
        read_only_fields = ['id', 'created_at']