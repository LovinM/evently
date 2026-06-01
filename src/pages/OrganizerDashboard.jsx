import React, { useState, useEffect } from "react";
import { createEvent, fetchEvents, deleteEvent, updateEvent } from "../services/api";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";

function OrganizerDashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingEvent, setEditingEvent] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [eventRSVPs, setEventRSVPs] = useState([]);
  const [showRSVPModal, setShowRSVPModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    location: "",
    category: "lifestyle",
    image: "",
    about: "",
    price: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    loadMyEvents();
  }, []);
const loadMyEvents = async () => {
  const data = await fetchEvents();
  console.log('Fetched events:', data);
  const user = JSON.parse(localStorage.getItem('user'));
  
  const allEvents = data.results || data || [];
  const myEvents = allEvents.filter(e => e.organizer?.id === user?.id);
  
  console.log('My events:', myEvents);
  setEvents(myEvents);
  setLoading(false);
};

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (editingEvent) {
      
      const result = await updateEvent(editingEvent.id, formData);
      if (result.id) {
        alert('Event updated successfully!');
        setEditingEvent(null);
        setFormData({ 
          title: "", 
          date: "", 
          location: "", 
          category: "lifestyle", 
          image: "",
          about: "",
          price: ""
        });
        loadMyEvents();
      } else {
        alert('Failed to update event.');
      }
    } else {
     
      const result = await createEvent(formData);
      if (result.id) {
        alert('Event created successfully!');
        setFormData({ 
          title: "", 
          date: "", 
          location: "", 
          category: "lifestyle", 
          image: "",
          about: "",
          price: ""
        });
        loadMyEvents();
      } else {
        alert('Failed to create event.');
      }
    }
  };

  const handleDelete = async (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      await deleteEvent(eventId);
      loadMyEvents();
    }
  };

  const viewRSVPs = async (event) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://127.0.0.1:8000/api/events/${event.id}/rsvp_list/`, {
        headers: {
          'Authorization': `Token ${token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setEventRSVPs(data);
        setSelectedEvent(event);
        setShowRSVPModal(true);
      } else {
        alert('No RSVPs yet for this event');
      }
    } catch (error) {
      console.error('Error fetching RSVPs:', error);
      alert('Failed to load RSVPs');
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading your events..." />;
  }

  return (
    <div
      className="min-vh-100 py-5"
      style={{ background: "linear-gradient(135deg, #fdfbfb, #ebedee)" }}
    >
      <div className="container">
        <h2 className="fw-bold text-center mb-4">Organizer Dashboard </h2>

      
        <div className="card shadow-sm border-0 mb-5 p-4">
          <h5 className="fw-semibold mb-3">
            {editingEvent ? ' Edit Event' : ' Add New Event'}
          </h5>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Event Title"
                  required
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="form-control"
                 
                  required
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Location"
                  required
                />
              </div>
              <div className="col-md-6">
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="festivals & concerts">Festivals & Concerts</option>
                  <option value="nightlife & parties">Nightlife & Parties</option>
                  <option value="social & meetups">Social & Meetups</option>
                  <option value="food & drink">Food & Drink</option>
                  <option value="arts & exhibitions">Arts & Exhibitions</option>
                  <option value="outdoor & adventure">Outdoor & Adventure</option>
                  <option value="sports & active">Sports & Active</option>
                  <option value="fitness & wellness">Fitness & Wellness</option>
                  <option value="lifestyle">Lifestyle</option>
                </select>
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="form-control"
                  
                  required
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Image URL"
                />
              </div>
              <div className="col-md-12">
                <textarea
                  name="about"
                  value={formData.about}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="About the event"
                  rows="3"
                  required
                />
              </div>
            </div>
            <div className="text-center mt-4">
              <button 
                type="submit" 
                className="btn rounded-pill px-4 me-2"
                style={{ backgroundColor: '#6f42c1', color: 'white', border: 'none' }}
              >
                {editingEvent ? 'Update Event' : 'Post Event'}
              </button>
              {editingEvent && (
                <button 
                  type="button"
                  className="btn btn-outline-secondary rounded-pill px-4"
                  onClick={() => {
                    setEditingEvent(null);
                    setFormData({ 
                      title: "", 
                      date: "", 
                      location: "", 
                      category: "lifestyle", 
                      image: "",
                      about: "",
                      price: ""
                    });
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

       
        <h4 className="fw-semibold mb-3">Your Posted Events ({events.length})</h4>
        {events.length === 0 ? (
          <p className="text-muted fst-italic">
            No events posted yet. Add one above!
          </p>
        ) : (
          <div className="row g-4">
            {events.map((event) => (
              <div key={event.id} className="col-md-4">
                <div className="card shadow-sm border-0 h-100">
                  {event.image && (
                    <img
                      src={event.image}
                      className="card-img-top"
                      alt={event.title}
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                  )}
                  <div className="card-body">
                    <h5 className="card-title fw-bold">{event.title}</h5>
                    <p className="text-muted mb-1"> {event.date}</p>
                    <p className="text-muted mb-2"> {event.location}</p>
                    <span className="badge mb-2" style={{ backgroundColor: '#6f42c1', color: 'white' }}>
                      {event.category}
                    </span>
                    
                   
                    <div 
                      className="alert alert-success mt-2 mb-2 py-2" 
                      role="alert"
                      onClick={() => viewRSVPs(event)}
                      style={{ cursor: 'pointer' }}
                    >
                      <strong>{event.total_rsvps || 0}</strong> people registered
                      <br />
                      <small className="text-muted">Click to view details →</small>
                    </div>
                    
                    <p className="small text-muted mb-3">{event.about.substring(0, 80)}...</p>
                    
                 
                    <div className="d-flex gap-2 flex-wrap">
                      <button 
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => navigate(`/event/${event.id}`)}
                      >
                        View
                      </button>
                      <button 
                        className="btn btn-sm btn-warning text-white"
                        onClick={() => {
                          setEditingEvent(event);
                          setFormData({
                            title: event.title,
                            date: event.date,
                            location: event.location,
                            category: event.category,
                            image: event.image,
                            about: event.about,
                            price: event.price
                          });
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(event.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    
      {showRSVPModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header" style={{ backgroundColor: '#6f42c1', color: 'white' }}>
                <h5 className="modal-title">
                  RSVPs for: {selectedEvent?.title}
                </h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  onClick={() => setShowRSVPModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                {eventRSVPs.length === 0 ? (
                  <div className="text-center py-5">
                    <p className="text-muted">No RSVPs yet for this event.</p>
                    <small>Share your event to get more attendees!</small>
                  </div>
                ) : (
                  <>
                    <div className="alert alert-info mb-3">
                      <strong>{eventRSVPs.length}</strong> {eventRSVPs.length === 1 ? 'person has' : 'people have'} registered for this event
                    </div>
                    <div className="list-group">
                      {eventRSVPs.map((rsvp, index) => (
                        <div key={rsvp.id} className="list-group-item">
                          <div className="d-flex align-items-center">
                            <div 
                              className="rounded-circle d-flex align-items-center justify-content-center me-3"
                              style={{ 
                                width: '50px', 
                                height: '50px',
                                backgroundColor: '#6f42c1',
                                color: 'white',
                                fontWeight: 'bold',
                                fontSize: '1.2rem'
                              }}
                            >
                              {rsvp.user.username.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-grow-1">
                              <h6 className="mb-0">{rsvp.user.username}</h6>
                              <small className="text-muted">{rsvp.user.email}</small>
                            </div>
                            <div className="text-end">
                              <span className="badge bg-success mb-1">{rsvp.status}</span>
                              <br />
                              <small className="text-muted">
                                {new Date(rsvp.created_at).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </small>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => setShowRSVPModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrganizerDashboard;