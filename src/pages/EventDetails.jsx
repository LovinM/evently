import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchEventById, rsvpToEvent, cancelRSVP, fetchEventReviews, createReview } from "../services/api";
import { FaWhatsapp, FaTwitter, FaInstagram } from 'react-icons/fa';
import LoadingSpinner from "../components/LoadingSpinner";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasRSVP, setHasRSVP] = useState(false);
  const [rsvpLoading, setRsvpLoading] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });
  const token = localStorage.getItem('token');

  useEffect(() => {
    const loadEventAndReviews = async () => {
      const eventData = await fetchEventById(id);
      setEvent(eventData);
      
      const reviewsData = await fetchEventReviews(id);
      setReviews(reviewsData);
      
      setLoading(false);
    };
    loadEventAndReviews();
  }, [id]);

  const handleRSVP = async () => {
    if (!token) {
      navigate('/login');
      return;
    }

    setRsvpLoading(true);
    const result = await rsvpToEvent(id);
    setRsvpLoading(false);

    if (result.id) {
      setHasRSVP(true);
      alert('Successfully registered for event!');
    } else if (result.detail) {
      alert(result.detail);
    }
  };

  const handleCancelRSVP = async () => {
    setRsvpLoading(true);
    const result = await cancelRSVP(id);
    setRsvpLoading(false);

    if (result.detail && !result.error) {
      setHasRSVP(false);
      alert('RSVP cancelled successfully!');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    const result = await createReview({
      event: id,
      rating: reviewData.rating,
      comment: reviewData.comment
    });
    if (result.id) {
      alert('Review posted!');
      setShowReviewForm(false);
      setReviewData({ rating: 5, comment: '' });
      const reviewsData = await fetchEventReviews(id);
      setReviews(reviewsData);
    } else {
      alert(result.detail || 'Failed to post review');
    }
  };

  if (loading) {
  return <LoadingSpinner message="Loading event details..." />;
}
  if (!event) {
    return (
      <div className="container py-5">
        <button
          onClick={() => navigate(-1)}
          className="btn btn-outline-secondary mb-4 rounded-pill"
        >
          ← Back
        </button>
        <div className="text-center py-5">
          <h3>Event not found</h3>
          <p className="text-muted">
            The event you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }
  
  return (
    <div
      className="min-vh-100 d-flex justify-content-center align-items-center py-5"
      style={{ background: "linear-gradient(135deg, #fdfbfb, #ebedee)" }}
    >
      <div className="container" style={{ maxWidth: "900px" }}>
        <button
          onClick={() => navigate(-1)}
          className="btn btn-outline-secondary mb-4 rounded-pill"
        >
          ← Back
        </button>

        <div className="card border-0 shadow-sm">
          <img
            src={event.image}
            className="card-img-top"
            alt={event.title}
            style={{ height: "360px", objectFit: "cover" }}
          />
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-start mb-2">
              <div>
                <h2 className="fw-bold">{event.title}</h2>
                <p className="text-muted mb-1"> {event.date}</p>
                <p className="text-muted mb-2"> {event.location}</p>
              </div>
              <div className="text-end">
                <span className="badge bg-light text-dark fs-6 border px-3 py-2">
                  {event.price === "Free" ? "Free" : `KSH ${event.price}`}
                </span>
              </div>
            </div>

            <h5 className="fw-semibold mt-3">About</h5>
            <p className="text-muted">{event.about}</p>

           
            <div className="mt-4 mb-3">
              <h6 className="fw-semibold mb-2">Share this event:</h6>
              <div className="d-flex gap-2">
              
                <a
                
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Check out this event: ${event.title} - ${window.location.href}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success btn-sm d-flex align-items-center gap-2"
                  title="Share on WhatsApp"
                >
                  <FaWhatsapp size={18} />
                  WhatsApp
                </a>

               
                <a
                
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    `Check out ${event.title}`
                  )}&url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark btn-sm d-flex align-items-center gap-2"
                  title="Share on Twitter/X"
                >
                  <FaTwitter size={18} />
                  Twitter
                </a>

               
                <button
                  className="btn btn-sm d-flex align-items-center gap-2"
                  style={{ backgroundColor: '#E4405F', color: 'white' }}
                  onClick={() => {
                    alert('Link copied! Paste in Instagram: ' + window.location.href);
                    navigator.clipboard.writeText(window.location.href);
                  }}
                  title="Copy link for Instagram"
                >
                  <FaInstagram size={18} />
                  Instagram
                </button>
              </div>
            </div>

          
            <div className="text-center mt-4">
              <div className="d-flex justify-content-center gap-3">
              
                {!hasRSVP ? (
                  <button 
                    className="btn rounded-pill px-4 py-2"
                    style={{ backgroundColor: '#6f42c1', color: 'white', border: 'none' }}
                    onClick={handleRSVP}
                    disabled={rsvpLoading}
                  >
                    {rsvpLoading ? 'Processing...' : 'RSVP'}
                  </button>
                ) : (
                  <button 
                    className="btn btn-outline-danger rounded-pill px-4 py-2"
                    onClick={handleCancelRSVP}
                    disabled={rsvpLoading}
                  >
                    {rsvpLoading ? 'Processing...' : 'Cancel RSVP'}
                  </button>
                )}
                
            
                <button 
                  className="btn rounded-pill px-4 py-2"
                  style={{ backgroundColor: '#6f42c1', color: 'white', border: 'none' }}
                  onClick={() => alert('Payment integration coming soon! (M-Pesa will be integrated here)')}
                >
                  Buy Ticket
                </button>
              </div>
            </div>

          
            <div className="mt-5">
              <h5 className="fw-semibold mb-3">Reviews ({reviews.length})</h5>
              
              {token && (
                <button 
                  className="btn btn-sm btn-outline-primary mb-3"
                  onClick={() => setShowReviewForm(!showReviewForm)}
                >
                  {showReviewForm ? 'Cancel' : 'Leave us a Review'}
                </button>
              )}
              
            
              {showReviewForm && (
                <div className="card p-3 mb-4">
                  <form onSubmit={handleReviewSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Rating</label>
                      <select 
                        className="form-select"
                        value={reviewData.rating}
                        onChange={(e) => setReviewData({...reviewData, rating: e.target.value})}
                      >
                        <option value="5">★★★★★ (5 stars)</option>
                        <option value="4">★★★★ (4 stars)</option>
                        <option value="3">★★★ (3 stars)</option>
                        <option value="2">★★ (2 stars)</option>
                        <option value="1">★ (1 star)</option>
                      </select>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Comment</label>
                      <textarea 
                        className="form-control"
                        rows="3"
                        value={reviewData.comment}
                        onChange={(e) => setReviewData({...reviewData, comment: e.target.value})}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-primary btn-sm">Post Review</button>
                  </form>
                </div>
              )}
              
             
              {reviews.length === 0 ? (
                <p className="text-muted">No reviews yet. Be the first to review!</p>
              ) : (
                <div className="row g-3">
                  {reviews.map((review) => (
                    <div key={review.id} className="col-12">
                      <div className="card p-3">
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <div>
                            <strong>{review.user.username}</strong>
                            <div>{'★'.repeat(review.rating)}</div>
                          </div>
                          <small className="text-muted">
                            {new Date(review.created_at).toLocaleDateString()}
                          </small>
                        </div>
                        <p className="mb-0">{review.comment}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventDetails;