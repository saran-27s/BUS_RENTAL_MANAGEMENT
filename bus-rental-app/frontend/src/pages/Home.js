import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome to BusRental</h1>
          <p className="hero-subtitle">
            Your trusted partner for comfortable and affordable bus rentals
          </p>
          
          {isAuthenticated ? (
            <div className="welcome-user">
              <h2>Welcome back, {user?.name}!</h2>
              {user?.role === 'user' && (
                <div className="user-actions">
                  <Link to="/buses" className="cta-button">
                    Browse Buses
                  </Link>
                  <Link to="/my-bookings" className="cta-button secondary">
                    My Bookings
                  </Link>
                </div>
              )}
              {user?.role === 'admin' && (
                <div className="admin-actions">
                  <Link to="/admin" className="cta-button">
                    Admin Dashboard
                  </Link>
                </div>
              )}
              {user?.role === 'driver' && (
                <div className="driver-actions">
                  <Link to="/driver" className="cta-button">
                    Driver Dashboard
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="hero-actions">
              <Link to="/buses" className="cta-button">
                Browse Buses
              </Link>
              <Link to="/register" className="cta-button secondary">
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="features-section">
        <h2>Why Choose BusRental?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚌</div>
            <h3>Wide Selection</h3>
            <p>Choose from a variety of buses with different capacities and features</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Competitive Pricing</h3>
            <p>Transparent pricing per kilometer with no hidden charges</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Safe & Reliable</h3>
            <p>All buses are regularly maintained with experienced drivers</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Easy Booking</h3>
            <p>Simple online booking process with instant confirmation</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
