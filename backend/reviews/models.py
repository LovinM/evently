from django.db import models
from django.conf import settings
from events.models import Event

class Review(models.Model):
    """
    Review model - stores event reviews
    """
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='reviews'
    )
    
    event = models.ForeignKey(
        Event,
        on_delete=models.CASCADE,
        related_name='reviews'
    )
    
    rating = models.IntegerField()
    comment = models.TextField()
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.user.username} - {self.event.title} ({self.rating})"