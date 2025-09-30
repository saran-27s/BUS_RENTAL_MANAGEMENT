import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div className="unauthorized-page">
      <div className="unauthorized-content">
        <h1>🚫 Access Denied</h1>
        <p>You don't have permission to access this page.</p>
        <div className="unauthorized-actions">
          <Link to="/" className="cta-button">
            Go Home
          </Link>
          <Link to="/login" className="cta-button secondary">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
