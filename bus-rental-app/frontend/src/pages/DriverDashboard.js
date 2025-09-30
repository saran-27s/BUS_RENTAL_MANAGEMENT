import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DriverDashboard = () => {
  const [assignedBuses, setAssignedBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAssignedBuses();
  }, []);

  const fetchAssignedBuses = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      }
      
      const res = await axios.get('/api/driver/assigned-buses');
      setAssignedBuses(res.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching assigned buses:', error);
      setError('Error fetching assigned buses. Please try again.');
      setLoading(false);
    }
  };

  const updateBusStatus = async (busId, isAvailable) => {
    try {
      await axios.put(`/api/driver/bus/${busId}/status`, { isAvailable });
      alert(`Bus status updated to ${isAvailable ? 'Available' : 'Occupied'}`);
      fetchAssignedBuses();
    } catch (error) {
      console.error('Error updating bus status:', error);
      alert('Error updating bus status');
    }
  };

  if (loading) return <div className="loading">Loading your assigned buses...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="driver-dashboard">
      <div className="container">
        <h2>Driver Dashboard</h2>
        
        {assignedBuses.length === 0 ? (
          <div className="no-buses">
            <p>No buses assigned to you yet.</p>
            <p>Please contact the admin for bus assignments.</p>
          </div>
        ) : (
          <div className="assigned-buses">
            <h3>Your Assigned Buses ({assignedBuses.length})</h3>
            <div className="buses-grid">
              {assignedBuses.map(bus => (
                <div key={bus._id} className="bus-card">
                  <img src={bus.image} alt={bus.name} className="bus-image" />
                  <div className="bus-info">
                    <h4>{bus.name} - {bus.model}</h4>
                    <p><strong>Capacity:</strong> {bus.capacity} passengers</p>
                    <p><strong>Price:</strong> ₹{bus.pricePerKm} per km</p>
                    <p><strong>Mileage:</strong> {bus.mileage} km/l</p>
                    <p><strong>Route:</strong> {bus.source} → {bus.destination}</p>
                    <div className="bus-features">
                      <strong>Features:</strong>
                      <div className="features-tags">
                        {bus.features.map((feature, index) => (
                          <span key={index} className="feature-tag">{feature}</span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bus-status-section">
                      <div className={`availability ${bus.isAvailable ? 'available' : 'occupied'}`}>
                        Status: {bus.isAvailable ? 'Available' : 'Occupied'}
                      </div>
                      
                      <div className="status-controls">
                        <button 
                          onClick={() => updateBusStatus(bus._id, true)}
                          className={`status-btn ${bus.isAvailable ? 'active' : ''}`}
                          disabled={bus.isAvailable}
                        >
                          Mark Available
                        </button>
                        <button 
                          onClick={() => updateBusStatus(bus._id, false)}
                          className={`status-btn occupied ${!bus.isAvailable ? 'active' : ''}`}
                          disabled={!bus.isAvailable}
                        >
                          Mark Occupied
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DriverDashboard;
