from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Event, RSVP
from .serializers import EventSerializer, RSVPSerializer

class EventViewSet(viewsets.ModelViewSet):
    queryset = Event.objects.all().order_by('-created_at')
    serializer_class = EventSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    
    def perform_create(self, serializer):
        serializer.save(organizer=self.request.user)
    
    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def rsvp(self, request, pk=None):
        event = self.get_object()
        user = request.user
        
        rsvp, created = RSVP.objects.get_or_create(
            user=user,
            event=event,
            defaults={'status': 'confirmed'}
        )
        
        if not created:
            return Response(
                {'detail': 'You have already registered for this event.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        serializer = RSVPSerializer(rsvp)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
    @action(detail=True, methods=['delete'], permission_classes=[permissions.IsAuthenticated])
    def cancel_rsvp(self, request, pk=None):
        event = self.get_object()
        user = request.user
        
        try:
            rsvp = RSVP.objects.get(user=user, event=event)
            rsvp.delete()
            return Response({'detail': 'RSVP cancelled successfully.'})
        except RSVP.DoesNotExist:
            return Response(
                {'detail': 'You have not registered for this event.'},
                status=status.HTTP_404_NOT_FOUND
            )
    
    @action(detail=True, methods=['get'], permission_classes=[permissions.IsAuthenticated])
    def rsvp_list(self, request, pk=None):
        """Get list of RSVPs for this event"""
        event = self.get_object()
        
        # Only event organizer can see RSVPs
        if event.organizer != request.user:
            return Response(
                {'detail': 'You do not have permission to view RSVPs for this event.'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        rsvps = event.rsvps.filter(status='confirmed').select_related('user')
        serializer = RSVPSerializer(rsvps, many=True)
        return Response(serializer.data)

class RSVPViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = RSVPSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        # Return RSVPs for the authenticated user
        user = self.request.user
        print(f"Fetching RSVPs for user: {user.username} (ID: {user.id})")  # Debug
        rsvps = RSVP.objects.filter(user=user)
        print(f"Found {rsvps.count()} RSVPs")  # Debug
        return rsvps