import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🚌 BusRental
        </Link>
        
        <div className="nav-menu">
          {isAuthenticated ? (
            <>
              {user?.role === 'user' && (
                <>
                  <Link to="/buses" className="nav-link">Browse Buses</Link>
                  <Link to="/my-bookings" className="nav-link">My Bookings</Link>
                  <Link to="/feedback" className="nav-link">Feedback</Link>
                </>
              )}
              
              {user?.role === 'admin' && (
                <Link to="/admin" className="nav-link">Admin Dashboard</Link>
              )}
              
              {user?.role === 'driver' && (
                <Link to="/driver" className="nav-link">Driver Dashboard</Link>
              )}
              
              <Link to="/about" className="nav-link">About</Link>
              <button onClick={handleLogout} className="logout-btn">
                Logout ({user?.name})
              </button>
            </>
          ) : (
            <>
              <Link to="/buses" className="nav-link">Browse Buses</Link>
              <Link to="/about" className="nav-link">About</Link>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
