import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { logoutUser } from "../services/api";

function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
   
    const userData = localStorage.getItem('user');
    console.log('Navbar checking user:', userData); 
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      setUser(null);
    }
  }, [location]);

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary" to="/">
          Evently
        </Link>
        <div className="collapse navbar-collapse">
          
          {user && (
            <span className="navbar-text">
              Welcome, <strong className="text-primary">{user.username}</strong> 
            </span>
          )}
          
          
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/explore">Explore</Link>
            </li>
            {user && user.user_type === 'organizer' && (
              <li className="nav-item">
                <Link className="nav-link" to="/organizer">Dashboard</Link>
              </li>
            )}
            
           
              {user ? (
  <>
    <li className="nav-item">
      <Link className="nav-link" to="/profile">Profile</Link>
    </li>
    <li className="nav-item">
      <button 
        className="nav-link btn btn-link text-danger" 
        onClick={handleLogout}
        style={{ 
          border: 'none', 
          background: 'none',
          padding: '0.5rem 1rem',
          textDecoration: 'none'
        }}
      >
        Logout
      </button>
    </li>
  </>
) : (
  <>
    <li className="nav-item">
      <Link className="nav-link" to="/login">Login</Link>
    </li>
    <li className="nav-item">
      <Link className="nav-link" to="/register">Register</Link>
    </li>
  </>
)}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;