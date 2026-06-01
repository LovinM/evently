import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchEvents } from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";

function Explore() {
  const [filter, setFilter] = useState("All");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("All");     
  const [locationFilter, setLocationFilter] = useState("All"); 

  useEffect(() => {
    const loadEvents = async () => {
      const data = await fetchEvents();
      // Handle paginated response
      const eventsList = Array.isArray(data) ? data : (data.results || []);
      setEvents(eventsList);
      setLoading(false);
      
      // Check for search query in URL
      const params = new URLSearchParams(window.location.search);
      const search = params.get('search');
      if (search) {
        setSearchQuery(search);
      }
    };
    loadEvents();
  }, []);

  if (loading) {
    return <LoadingSpinner message="Loading events..." />;
  }

  // Filter events
  const filteredEvents = events.filter((event) => {
    if (filter !== "All") {
      const categoryMap = {
        "Festivals & Concerts": "festivals_concerts",
        "Nightlife & Parties": "nightlife_parties",
        "Social & Meetups": "social_meetups",
        "Food & Drink": "food_drink",
        "Arts & Exhibitions": "arts_exhibitions",
        "Outdoor & Adventure": "outdoor_adventure",
        "Sports & Active": "sports_activity",
        "Fitness & Wellness": "fitness_wellness",
        "Lifestyle": "lifestyle"
      };
      if (event.category !== categoryMap[filter]) {
        return false;
      }
    }
   
    if (searchQuery !== "") {
      const query = searchQuery.toLowerCase();
      return (
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query)
      );
    }
    return true;
  });
    

  return (
    <div
      className="min-vh-100 py-5"
      style={{
        background: "linear-gradient(135deg, #f8f9fa, #e9ecef)",
      }}
    >
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="fw-bold mb-3">Explore Events</h1>
          <p className="text-muted">
            Browse upcoming events, top picks, and nearby activities tailored for you.
          </p>
        </div>

        {/* Search Bar */}
        <div className="input-group mb-4 w-75 mx-auto">
          <input
            type="text"
            className="form-control rounded-pill"
            placeholder="Search by name or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Category Filter Buttons */}
        <div className="d-flex justify-content-center gap-2 mb-4 flex-wrap">
          {[
            "All",
            "Festivals & Concerts",
            "Nightlife & Parties",
            "Social & Meetups",
            "Food & Drink",
            "Arts & Exhibitions",
            "Outdoor & Adventure",
            "Sports & Active",
            "Fitness & Wellness",
            "Lifestyle"
          ].map((cat) => (
            <button
              key={cat}
              className={`btn btn-sm rounded-pill ${
                filter === cat ? "btn-primary" : "btn-outline-primary"
              }`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
       
        {filteredEvents.length === 0 ? (
          <div className="text-center py-5">
            <h5 className="text-muted">No events found</h5>
            <p className="text-muted">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="row g-4">
            {filteredEvents.map((event) => (
              <div key={event.id} className="col-md-4">
                <div className="card shadow-sm border-0 h-100">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h5 className="card-title fw-bold">{event.title}</h5>
                    <p className="text-muted mb-1"> {event.date}</p>
                    <p className="text-muted mb-2"> {event.location}</p>
                    <span className="badge bg-primary mb-2">{event.category}</span>
                    <br />
                    <Link
                      to={`/event/${event.id}`}
                      className="btn btn-outline-primary rounded-pill btn-sm mt-2"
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
    </div>
  );
}

export default Explore;