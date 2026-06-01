from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    """
    Custom User model extending AbstractUser to add user_type and profile_picture.
    """
    
    USER_TYPE_CHOICES = (
        ('organizer', 'Organizer'),
        ('attendee', 'Attendee'),
    )

    user_type = models.CharField(
        max_length=10, 
        choices=USER_TYPE_CHOICES, 
        default='attendee'
    )
    profile_picture = models.URLField(max_length=500, blank=True, null=True)
    
   
    
    def __str__(self):
        return self.username
    
    class Meta:
        swappable = 'AUTH_USER_MODEL'