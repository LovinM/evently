import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchEvents } from "../services/api";

function Home() {
  const [events, setEvents] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadEvents = async () => {
      const data = await fetchEvents();
     
      const eventsList = Array.isArray(data) ? data : (data.results || []);
      setEvents(eventsList);
    };
    loadEvents();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/explore?search=${searchQuery}`);
  };

  const featuredEvents = events.slice(0, 3);

  return (
    <>
     
      <section
        className="d-flex flex-column justify-content-center align-items-center text-center text-light"
        style={{
          height: "90vh",
          background:
            "linear-gradient(135deg, rgba(14,10,40,0.7), rgba(40,20,80,0.65)), url('https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1600&q=80') center/cover no-repeat",
          backgroundBlendMode: "overlay",
        }}
      >
        <div className="container">
          <h1
            className="display-5 fw-bold mb-3"
            style={{
              letterSpacing: "0.5px",
              color: "#fff",
              textShadow: "0 6px 18px rgba(0,0,0,0.55)",
            }}
          >
            Find Events You'll Love 
          </h1>
          <p
            className="lead mb-4"
            style={{
              maxWidth: "620px",
              margin: "0 auto",
              color: "#f3f3f3",
              fontWeight: "300",
              textShadow: "0 3px 10px rgba(0,0,0,0.35)",
            }}
          >
            From concerts to art fairs and outdoor adventures — discover what's
            happening around you, today.
          </p>

        
          <form onSubmit={handleSearch}>
            <div
              className="bg-white rounded-pill shadow-lg p-2 d-flex justify-content-between align-items-center mx-auto"
              style={{
                maxWidth: "520px",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <input
                type="text"
                placeholder="Search events, venues or cities..."
                className="form-control border-0 rounded-pill px-3"
                style={{ fontSize: "0.95rem", color: "#333" }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="submit"
                className="btn rounded-pill px-4"
                style={{
                  backgroundColor: "#4913acff",
                  color: "#fff",
                  fontWeight: "500",
                }}
              >
                Search
              </button>
            </div>
          </form>

          
          <div className="mt-5">
            <Link
              to="/explore"
              className="btn btn-outline-light btn-lg rounded-pill px-5 fw-semibold"
              style={{
                borderWidth: "2px",
                transition: "all 0.3s ease",
              }}
            >
              Explore Events
            </Link>
          </div>
        </div>
      </section>

      <section
        className="py-5"
        style={{
          background: "linear-gradient(135deg, #faf9ff 0%, #f0efff 100%)",
        }}
      >
        <div className="container">
          <h2
            className="fw-bold text-center mb-5"
            style={{ color: "#4b3ed9", letterSpacing: "0.5px" }}
          >
            Featured Events
          </h2>

          {featuredEvents.length === 0 ? (
            <div className="text-center text-muted">
              <p>Loading featured events...</p>
            </div>
          ) : (
            <div className="row g-4">
              {featuredEvents.map((event) => (
                <div className="col-md-4" key={event.id}>
                  <div
                    className="card border-0 shadow-sm h-100"
                    style={{
                      borderRadius: "1rem",
                      overflow: "hidden",
                      transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-8px)";
                      e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.15)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "";
                    }}
                  >
                    <img
                      src={event.image}
                      alt={event.title}
                      className="card-img-top"
                      style={{ height: "230px", objectFit: "cover" }}
                    />
                    <div className="card-body">
                      <h5 className="fw-bold text-dark">{event.title}</h5>
                      <p className="text-muted mb-1"> {event.date}</p>
                      <p className="text-muted mb-2"> {event.location}</p>
                      <Link
                        to={`/event/${event.id}`}
                        className="btn btn-outline-primary rounded-pill px-3"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

   
      <section
        className="text-center text-light py-5"
        style={{
          background:
            "linear-gradient(135deg, rgba(90,70,180,0.9), rgba(120,90,220,0.9))",
        }}
      >
        <div className="container">
          <h2 className="fw-bold mb-3">Host Your Own Event</h2>
          <p
            className="lead mb-4"
            style={{ maxWidth: "600px", margin: "0 auto", color: "#f2eefb" }}
          >
            Join Evently as an organizer and showcase your event to a vibrant
            community of explorers.
          </p>
          <Link
            to="/organizer"
            className="btn btn-light rounded-pill px-5 py-2 fw-semibold"
          >
            Get Started
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;