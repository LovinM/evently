import React, { useState } from "react";

function Reviews() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "John Daudi",
      rating: 5,
      comment: "Amazing event! So well organized and fun.",
    },
    {
      id: 2,
      name: "Mary Wanjiru.",
      rating: 4,
      comment: "Loved the music, but the venue was a bit crowded.",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    rating: "",
    comment: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.comment || !formData.rating) return;
    const newReview = {
      id: Date.now(),
      ...formData,
      rating: parseInt(formData.rating),
    };
    setReviews([newReview, ...reviews]);
    setFormData({ name: "", rating: "", comment: "" });
  };

  return (
    <div
      className="min-vh-100 py-5"
      style={{
        background: "linear-gradient(135deg, #fdfbfb, #ebedee)",
      }}
    >
      <div className="container">
        <h2 className="fw-bold text-center mb-4">Event Reviews </h2>

        {/* Review Form */}
        <div className="card shadow-sm border-0 mb-5 p-4">
          <h5 className="fw-semibold mb-3">Leave a Review</h5>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="col-md-6">
                <select
                  name="rating"
                  value={formData.rating}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">Rating (1–5)</option>
                  {[1, 2, 3, 4, 5].map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-12">
                <textarea
                  name="comment"
                  value={formData.comment}
                  onChange={handleChange}
                  className="form-control"
                  rows="3"
                  placeholder="Your feedback..."
                  required
                />
              </div>
            </div>
            <div className="text-center mt-4">
              <button type="submit" className="btn btn-primary rounded-pill px-4">
                Submit Review
              </button>
            </div>
          </form>
        </div>

        {/* Review List */}
        <h4 className="fw-semibold mb-3">What People Are Saying</h4>
        {reviews.map((review) => (
          <div key={review.id} className="card shadow-sm border-0 mb-3 p-3">
            <div className="d-flex justify-content-between">
              <h6 className="fw-bold mb-0">{review.name}</h6>
              <span className="text-warning">
                {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
              </span>
            </div>
            <p className="mt-2 text-muted">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reviews;
