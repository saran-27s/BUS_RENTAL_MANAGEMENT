import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      }
      
      const res = await axios.get('/api/bookings/my-bookings');
      setBookings(res.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      setError('Error fetching bookings. Please try again.');
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading your bookings...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="my-bookings">
      <div className="container">
        <h2>My Bookings</h2>
        
        {bookings.length === 0 ? (
          <div className="no-bookings">
            <p>You haven't made any bookings yet.</p>
            <a href="/buses" className="cta-button">Browse Buses</a>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map(booking => (
              <div key={booking._id} className="booking-card">
                <div className="booking-header">
                  <h3>Booking #{booking._id.slice(-6)}</h3>
                  <span className={`status ${booking.status}`}>
                    {booking.status}
                  </span>
                </div>
                
                <div className="booking-details">
                  <div className="booking-info">
                    <p><strong>Trip Date:</strong> {new Date(booking.tripDate).toLocaleDateString()}</p>
                    <p><strong>Distance:</strong> {booking.tripDistance} km</p>
                    <p><strong>Total Price:</strong> ₹{booking.totalPrice}</p>
                    <p><strong>Booked on:</strong> {new Date(booking.createdAt).toLocaleDateString()}</p>
                  </div>
                  
                  <div className="booked-buses">
                    <h4>Buses:</h4>
                    {booking.buses && booking.buses.length > 0 ? (
                      booking.buses.map(bus => (
                        <div key={bus._id} className="bus-mini-card">
                          <img src={bus.image || '/uploads/default-bus.jpg'} alt={bus.name} className="bus-mini-image" />
                          <div className="bus-mini-info">
                            <p><strong>{bus.name}</strong></p>
                            <p>{bus.capacity} seats • ₹{bus.pricePerKm}/km</p>
                            <p>{bus.source} → {bus.destination}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p>No bus details available</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
