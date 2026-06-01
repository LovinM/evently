const API_URL = 'http://127.0.0.1:8000/api';

export const fetchEvents = async () => {
  try {
    const response = await fetch(`${API_URL}/events/`);
    const data = await response.json();
    console.log('Fetch events response:', data); // Debug log
    return data; // Return the whole data object
  } catch (error) {
    console.error('Error fetching events:', error);
    return { results: [] };
  }
};


export const fetchEventById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/events/${id}/`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching event:', error);
    return null;
  }
};



export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_URL}/auth/register/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    const data = await response.json();
    if (response.ok) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  } catch (error) {
    console.error('Error registering:', error);
    return { error: 'Registration failed' };
  }
};

export const loginUser = async (credentials) => {
  try {
    console.log('Attempting login with:', credentials.username);
    
    const response = await fetch(`${API_URL}/auth/login/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    
    console.log('Response status:', response.status);
    console.log('Response OK?:', response.ok);
    
    const data = await response.json();
    console.log('Full response data:', data);
    console.log('data.token:', data.token);
    console.log('data.user:', data.user);
    
    if (response.ok && data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user)); // Get user from API response
    }
    return data;
  } catch (error) {
    console.error('Error logging in:', error);
    return { error: 'Login failed' };
  }
};
   

export const logoutUser = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};
export const rsvpToEvent = async (eventId) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/events/${eventId}/rsvp/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${token}`,
      },
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error RSVPing:', error);
    return { error: 'RSVP failed' };
  }
};

export const cancelRSVP = async (eventId) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/events/${eventId}/cancel_rsvp/`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Token ${token}`,
      },
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error cancelling RSVP:', error);
    return { error: 'Cancel failed' };
  }
};
export const createEvent = async (eventData) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/events/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${token}`,
      },
      body: JSON.stringify(eventData),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error creating event:', error);
    return { error: 'Failed to create event' };
  }
};

export const updateEvent = async (eventId, eventData) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/events/${eventId}/`, {
      method: 'PATCH',  // use PATCH to allow partial updates
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${token}`,
      },
      body: JSON.stringify(eventData),
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.detail || 'Failed to update event');
    }

    return await response.json();
  } catch (error) {
    console.error('Error updating event:', error);
    return { error: error.message };
  }
};

export const deleteEvent = async (eventId) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/events/${eventId}/`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Token ${token}`,
      },
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.detail || 'Failed to delete event');
    }

    return { success: true };
  } catch (error) {
    console.error('Error deleting event:', error);
    return { error: error.message };
  }
};



export const fetchEventReviews = async (eventId) => {
  try {
    const response = await fetch(`${API_URL}/reviews/?event=${eventId}`);
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return [];
  }
};

export const createReview = async (reviewData) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/reviews/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${token}`,
      },
      body: JSON.stringify(reviewData),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error creating review:', error);
    return { error: 'Failed to create review' };
  }
};
const loadUserData = async (userData) => {
  try {
    const token = localStorage.getItem('token');
    console.log('Loading data for user:', userData);
    
    if (userData.user_type === 'organizer') {
     
      const response = await fetch('http://127.0.0.1:8000/api/events/');
      const data = await response.json();
      console.log('All events:', data);
      const userEvents = data.results?.filter(e => e.organizer.id === userData.id) || [];
      console.log('My events:', userEvents);
      setMyEvents(userEvents);
    } else {
    
      console.log('Fetching RSVPs...');
      const response = await fetch('http://127.0.0.1:8000/api/rsvps/', {
        headers: { 'Authorization': `Token ${token}` },
      });
      console.log('RSVP response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('RSVP data:', data);
        
      
        const userRSVPs = data.results || [];
        console.log('Setting RSVPs:', userRSVPs);
        setMyRSVPs(userRSVPs);
      }
    }
  } catch (error) {
    console.error('Error loading user data:', error);
  }
  setLoading(false);
};
export const updateUserProfile = async (userData) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/auth/me/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${token}`,
      },
      body: JSON.stringify(userData),
    });
    const data = await response.json();
    if (response.ok) {
      localStorage.setItem('user', JSON.stringify(data));
    }
    return data;
  } catch (error) {
    console.error('Error updating profile:', error);
    return { error: 'Update failed' };
  }
};

export const changePassword = async (passwordData) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/auth/change-password/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${token}`,
      },
      body: JSON.stringify(passwordData),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error changing password:', error);
    return { error: 'Password change failed' };
  }
};