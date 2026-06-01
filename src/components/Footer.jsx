import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer style={{ backgroundColor: '#6f42c1', color: 'white' }} className="py-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold mb-3">Evently</h5>
            <p className="small" style={{ color: '#e9d5ff' }}>
              Discover and create amazing events in your city. Join thousands of event enthusiasts today!
            </p>
          </div>
          
          <div className="col-md-2 mb-3">
            <h6 className="fw-semibold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" style={{ color: '#e9d5ff', textDecoration: 'none' }}>Home</Link>
              </li>
              <li className="mb-2">
                <Link to="/explore" style={{ color: '#e9d5ff', textDecoration: 'none' }}>Explore</Link>
              </li>
              <li className="mb-2">
                <Link to="/organizer" style={{ color: '#e9d5ff', textDecoration: 'none' }}>For Organizers</Link>
              </li>
            </ul>
          </div>
          
          <div className="col-md-3 mb-3">
            <h6 className="fw-semibold mb-3">Support</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" style={{ color: '#e9d5ff', textDecoration: 'none' }}>Help Center</a>
              </li>
              <li className="mb-2">
                <a href="#" style={{ color: '#e9d5ff', textDecoration: 'none' }}>Contact Us</a>
              </li>
              <li className="mb-2">
                <a href="#" style={{ color: '#e9d5ff', textDecoration: 'none' }}>Privacy Policy</a>
              </li>
            </ul>
          </div>
          
          <div className="col-md-3 mb-3">
            <h6 className="fw-semibold mb-3">Connect</h6>
            <div className="d-flex gap-3">
              <a href="#" style={{ color: '#e9d5ff' }}>
                <i className="bi bi-facebook" style={{ fontSize: '1.5rem' }}></i>
              </a>
              <a href="#" style={{ color: '#e9d5ff' }}>
                <i className="bi bi-twitter" style={{ fontSize: '1.5rem' }}></i>
              </a>
              <a href="#" style={{ color: '#e9d5ff' }}>
                <i className="bi bi-instagram" style={{ fontSize: '1.5rem' }}></i>
              </a>
            </div>
          </div>
        </div>
        
        <hr style={{ borderColor: '#9f7aea', margin: '2rem 0 1rem' }} />
        
        <div className="text-center">
          <p className="small mb-0" style={{ color: '#e9d5ff' }}>
            © {new Date().getFullYear()} Evently. All rights reserved. | Made with Love.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;