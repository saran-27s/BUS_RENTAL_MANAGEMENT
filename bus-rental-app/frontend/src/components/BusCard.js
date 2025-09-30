import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BusCard = ({ bus }) => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="bus-card">
      <img 
        src={bus.image || '/uploads/default-bus.jpg'} 
        alt={bus.name} 
        className="bus-image"
        onError={(e) => {
          e.target.src = '/uploads/default-bus.jpg';
        }}
      />
      <div className="bus-info">
        <h3>{bus.name}</h3>
        <p className="bus-model">{bus.model}</p>
        <div className="bus-details">
          <span className="capacity">👥 {bus.capacity} seats</span>
          <span className="price">💰 ₹{bus.pricePerKm}/km</span>
          <span className="mileage">⛽ {bus.mileage} km/l</span>
        </div>
        <div className="bus-route">
          <span>{bus.source} → {bus.destination}</span>
        </div>
        <div className="bus-features">
          {bus.features && bus.features.length > 0 ? (
            bus.features.map((feature, index) => (
              <span key={index} className="feature-tag">{feature}</span>
            ))
          ) : (
            <span className="no-features">No features listed</span>
          )}
        </div>
        
        {isAuthenticated ? (
          <Link to={`/book/${bus._id}`} className="book-btn">
            Book Now
          </Link>
        ) : (
          <Link to="/login" className="book-btn">
            Login to Book
          </Link>
        )}
      </div>
    </div>
  );
};

export default BusCard;
