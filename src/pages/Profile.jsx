import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { updateUserProfile, changePassword } from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";


function Profile() {
  const [user, setUser] = useState(null);
  const [myRSVPs, setMyRSVPs] = useState([]);
  const [myEvents, setMyEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const navigate = useNavigate();


  const [editForm, setEditForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: ''
  });

  
  const [passwordForm, setPasswordForm] = useState({
    old_password: '',
    new_password: '',
    confirm_password: ''
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);
    setEditForm({
      first_name: userData.first_name || '',
      last_name: userData.last_name || '',
      email: userData.email || '',
      phone_number: userData.phone_number || ''
    });
    loadUserData(userData);
  }, [navigate]);

  const loadUserData = async (userData) => {
    try {
      const token = localStorage.getItem('token');
      
      if (userData.user_type === 'organizer') {
        const response = await fetch('http://127.0.0.1:8000/api/events/');
        const data = await response.json();
        const userEvents = data.results?.filter(e => e.organizer.id === userData.id) || [];
        setMyEvents(userEvents);
      } else {
        const response = await fetch('http://127.0.0.1:8000/api/rsvps/', {
          headers: { 'Authorization': `Token ${token}` },
        });
        
        if (response.ok) {
          const data = await response.json();
          const userRSVPs = data.results || [];
          setMyRSVPs(userRSVPs);
        }
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
    setLoading(false);
  };

  const handleEditProfile = async (e) => {
    e.preventDefault();
    const result = await updateUserProfile(editForm);
    
    if (result.id) {
      alert('Profile updated successfully!');
      setUser(result);
      setShowEditModal(false);
    } else {
      alert('Failed to update profile');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    
    if (passwordForm.new_password !== passwordForm.confirm_password) {
      alert('New passwords do not match!');
      return;
    }

    const result = await changePassword({
      old_password: passwordForm.old_password,
      new_password: passwordForm.new_password
    });

    if (result.message) {
      alert('Password changed successfully!');
      setShowPasswordModal(false);
      setPasswordForm({ old_password: '', new_password: '', confirm_password: '' });
    } else {
      alert(result.error || 'Failed to change password');
    }
  };

  if (loading) {
  return <LoadingSpinner message="Loading profile..." />;
}

  if (!user) {
    return null;
  }

  return (
    <div
      className="min-vh-100 py-5"
      style={{ background: "linear-gradient(135deg, #fdfbfb, #ebedee)" }}
    >
      <div className="container" style={{ maxWidth: "900px" }}>
        <h2 className="fw-bold text-center mb-5">My Profile</h2>

        
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body p-4">
            <div className="row align-items-center">
              <div className="col-md-3 text-center">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center mx-auto"
                  style={{ 
                    width: "120px", 
                    height: "120px",
                    backgroundColor: '#6f42c1'
                  }}
                >
                  <span className="text-white fs-1 fw-bold">
                    {user.username.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="col-md-9">
                <h3 className="fw-bold mb-2">{user.username}</h3>
                <p className="text-muted mb-1">
                  <strong>Email:</strong> {user.email}
                </p>
                {user.phone_number && (
                  <p className="text-muted mb-1">
                    <strong>Phone:</strong> {user.phone_number}
                  </p>
                )}
                <p className="text-muted mb-1">
                  <strong>Account Type:</strong>{" "}
                  <span className="badge" style={{ backgroundColor: '#6f42c1' }}>
                    {user.user_type === 'organizer' ? ' Event Organizer' : 'Event Attendee'}
                  </span>
                </p>
                {user.user_type === 'organizer' && (
                  <Link to="/organizer" className="btn btn-sm mt-2" style={{ backgroundColor: '#6f42c1', color: 'white' }}>
                    Go to Dashboard
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        
        {user.user_type === 'organizer' ? (
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h5 className="fw-semibold mb-3">My Events ({myEvents.length})</h5>
              
              {myEvents.length === 0 ? (
                <div className="text-muted text-center py-4">
                  <p>You haven't created any events yet.</p>
                  <Link to="/organizer" className="btn btn-outline-primary btn-sm">
                    Create Your First Event
                  </Link>
                </div>
              ) : (
                <div className="row g-3">
                  {myEvents.map((event) => (
                    <div key={event.id} className="col-md-6">
                      <div className="card h-100">
                        <div className="card-body">
                          <h6 className="fw-bold">{event.title}</h6>
                          <p className="text-muted small mb-1"> {event.date}</p>
                          <p className="text-muted small mb-2"> {event.location}</p>
                          <Link 
                            to={`/event/${event.id}`}
                            className="btn btn-sm btn-outline-primary"
                          >
                            View Event
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h5 className="fw-semibold mb-3"> My Event RSVPs ({myRSVPs.length})</h5>
              
              {myRSVPs.length === 0 ? (
                <div className="text-muted text-center py-4">
                  <p>You haven't RSVP'd to any events yet.</p>
                  <Link to="/explore" className="btn btn-outline-primary btn-sm">
                    Explore Events
                  </Link>
                </div>
              ) : (
                <div className="row g-3">
                  {myRSVPs.map((rsvp) => (
                    <div key={rsvp.id} className="col-md-6">
                      <div className="card h-100">
                        <div className="card-body">
                          <h6 className="fw-bold">{rsvp.event_title}</h6>
                          <p className="text-muted small mb-2">
                            Status: <span className="badge bg-success">{rsvp.status}</span>
                          </p>
                          <Link 
                            to={`/event/${rsvp.event}`}
                            className="btn btn-sm btn-outline-primary"
                          >
                            View Event
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        
        <div className="card shadow-sm border-0 mt-4">
          <div className="card-body p-4">
            <h5 className="fw-semibold mb-3">Account Settings</h5>
            <div className="d-flex gap-2">
              <button 
                className="btn btn-outline-primary btn-sm"
                onClick={() => setShowEditModal(true)}
              >
                Edit Profile
              </button>
              <button 
                className="btn btn-outline-secondary btn-sm"
                onClick={() => setShowPasswordModal(true)}
              >
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>

      {showEditModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Profile</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowEditModal(false)}
                ></button>
              </div>
              <form onSubmit={handleEditProfile}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">First Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editForm.first_name}
                      onChange={(e) => setEditForm({...editForm, first_name: e.target.value})}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Last Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editForm.last_name}
                      onChange={(e) => setEditForm({...editForm, last_name: e.target.value})}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={editForm.email}
                      onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editForm.phone_number}
                      onChange={(e) => setEditForm({...editForm, phone_number: e.target.value})}
                      placeholder="+254..."
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => setShowEditModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

     
      {showPasswordModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Change Password</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowPasswordModal(false)}
                ></button>
              </div>
              <form onSubmit={handleChangePassword}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Current Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={passwordForm.old_password}
                      onChange={(e) => setPasswordForm({...passwordForm, old_password: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">New Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={passwordForm.new_password}
                      onChange={(e) => setPasswordForm({...passwordForm, new_password: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Confirm New Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={passwordForm.confirm_password}
                      onChange={(e) => setPasswordForm({...passwordForm, confirm_password: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => setShowPasswordModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Change Password
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;