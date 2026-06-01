from django.db import models
from django.conf import settings
class Event(models.Model):
    """
    Event model - stores event information
    """
    CATEGORY_CHOICES = (
        ('festivals_concerts', 'Festivals & Concerts'),
        ('nightlife_parties', 'Nightlife & Parties'),
        ('social_meetups', 'Social & Meetups'),
        ('food_drink', 'Food & Drink'),
        ('arts_exhibitions', 'Arts & Exhibitions'),
        ('outdoor_adventure', 'Outdoor & Adventure'),
        ('sports_active', 'Sports & Active'),
        ('fitness_wellness', 'Fitness & Wellness'),
        ('lifestyle', 'Lifestyle'),
    )
    
    title = models.CharField(max_length=200)
    about = models.TextField()
    
    organizer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='organized_events'
    )
    
    date = models.CharField(max_length=50)
    location = models.CharField(max_length=300)
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES, default='lifestyle')
    image = models.URLField(max_length=500, blank=True)
    price = models.CharField(max_length=20)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.title
   
    
class RSVP(models.Model):
    """
    RSVP model - tracks event registrations
    """
    STATUS_CHOICES = (
        ('confirmed', 'Confirmed'),
        ('cancelled', 'Cancelled'),
    )
    
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='rsvps'
    )
    
    event = models.ForeignKey(
        Event,
        on_delete=models.CASCADE,
        related_name='rsvps'
    )
    
    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        default='confirmed'
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.user.username} - {self.event.title}"
    
    class Meta:
        unique_together = ['user', 'event']  # One RSVP per user per event