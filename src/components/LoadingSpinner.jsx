import React from 'react';

function LoadingSpinner({ message = "Loading..." }) {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center py-5">
      <div 
        className="spinner-border mb-3" 
        role="status"
        style={{ 
          width: '3rem', 
          height: '3rem',
          color: '#6f42c1'
        }}
      >
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="text-muted">{message}</p>
    </div>
  );
}

export default LoadingSpinner;