import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useForm } from 'react-hook-form';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('buses');
  const [buses, setBuses] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [availableDrivers, setAvailableDrivers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    
    try {
      if (activeTab === 'buses') {
        const [busesRes, driversRes] = await Promise.all([
          axios.get('/api/buses'),
          axios.get('/api/admin/drivers')
        ]);
        setBuses(busesRes.data);
        setDrivers(driversRes.data);
        
        // Filter available drivers (those with fewer than 2 assigned buses)
        const available = driversRes.data.filter(driver => 
          !driver.assignedBuses || driver.assignedBuses.length < 2
        );
        setAvailableDrivers(available);
        
      } else if (activeTab === 'drivers') {
        const res = await axios.get('/api/admin/drivers');
        setDrivers(res.data);
      } else if (activeTab === 'bookings') {
        const res = await axios.get('/api/admin/bookings');
        setBookings(res.data);
      } else if (activeTab === 'feedback') {
        const res = await axios.get('/api/admin/feedback');
        setFeedback(res.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setError(`Error fetching ${activeTab}. Please try again.`);
    }
    
    setLoading(false);
  };

  const onSubmitBus = async (data) => {
    try {
      const formData = new FormData();
      Object.keys(data).forEach(key => {
        if (key === 'image' && data[key][0]) {
          formData.append('image', data[key][0]);
        } else if (key === 'features') {
          formData.append('features', data[key]);
        } else {
          formData.append(key, data[key]);
        }
      });

      await axios.post('/api/admin/buses', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      alert('Bus added successfully!');
      reset();
      if (activeTab === 'buses') fetchData();
    } catch (error) {
      console.error('Error adding bus:', error);
      alert('Error adding bus: ' + (error.response?.data?.message || error.message));
    }
  };

  const onSubmitDriver = async (data) => {
    try {
      await axios.post('/api/admin/drivers', data);
      alert('Driver added successfully!');
      reset();
      if (activeTab === 'drivers') fetchData();
    } catch (error) {
      console.error('Error adding driver:', error);
      alert('Error adding driver: ' + (error.response?.data?.message || error.message));
    }
  };

  const deleteBus = async (id) => {
    if (window.confirm('Are you sure you want to delete this bus?')) {
      try {
        await axios.delete(`/api/admin/buses/${id}`);
        alert('Bus deleted successfully!');
        fetchData();
      } catch (error) {
        console.error('Error deleting bus:', error);
        alert('Error deleting bus: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  const assignDriver = async (driverId, busId) => {
    if (!driverId) return;
    
    try {
      await axios.post('/api/admin/assign-bus', { driverId, busId });
      alert('Driver assigned successfully!');
      fetchData();
    } catch (error) {
      console.error('Error assigning driver:', error);
      alert('Error assigning driver: ' + (error.response?.data?.message || error.message));
    }
  };

  const unassignDriver = async (busId) => {
    if (window.confirm('Are you sure you want to unassign the driver from this bus?')) {
      try {
        await axios.post('/api/admin/unassign-bus', { busId });
        alert('Driver unassigned successfully!');
        fetchData();
      } catch (error) {
        console.error('Error unassigning driver:', error);
        alert('Error unassigning driver: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  const updateBookingStatus = async (bookingId, newStatus) => {
    try {
      await axios.put(`/api/admin/bookings/${bookingId}/status`, { status: newStatus });
      alert(`Booking status updated to ${newStatus}!`);
      fetchData();
    } catch (error) {
      console.error('Error updating booking status:', error);
      alert('Error updating booking status: ' + (error.response?.data?.message || error.message));
    }
  };

  if (loading) return <div className="loading">Loading {activeTab}...</div>;

  return (
    <div className="admin-dashboard">
      <div className="container">
        <h2>Admin Dashboard</h2>
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        
        <div className="admin-tabs">
          {['buses', 'drivers', 'bookings', 'feedback'].map(tab => (
            <button
              key={tab}
              className={`tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="admin-content">
          {activeTab === 'buses' && (
            <div className="buses-management">
              <div className="add-bus-form">
                <h3>Add New Bus</h3>
                <form onSubmit={handleSubmit(onSubmitBus)} className="bus-form">
                  <input {...register('name', { required: true })} placeholder="Bus Name" />
                  <input {...register('model', { required: true })} placeholder="Model" />
                  <input {...register('capacity', { required: true })} type="number" placeholder="Capacity" />
                  <input {...register('pricePerKm', { required: true })} type="number" step="0.01" placeholder="Price per KM" />
                  <input {...register('mileage', { required: true })} type="number" step="0.1" placeholder="Mileage" />
                  <input {...register('features')} placeholder="Features (AC,Wi-Fi,GPS)" />
                  <input {...register('source', { required: true })} placeholder="Source" />
                  <input {...register('destination', { required: true })} placeholder="Destination" />
                  <input {...register('image')} type="file" accept="image/*" />
                  <button type="submit">Add Bus</button>
                </form>
              </div>

              <div className="buses-list">
                <h3>Manage Buses ({buses.length})</h3>
                <div className="buses-table">
                  {buses.map(bus => (
                    <div key={bus._id} className="bus-row">
                      <img src={bus.image} alt={bus.name} className="bus-thumb" />
                      <div className="bus-details">
                        <h4>{bus.name} - {bus.model}</h4>
                        <p>{bus.capacity} seats • ₹{bus.pricePerKm}/km • {bus.mileage} km/l</p>
                        <p>{bus.source} → {bus.destination}</p>
                        <div className="driver-assignment">
                          <strong>Assigned Driver:</strong>
                          {bus.driver ? (
                            <div className="assigned-driver">
                              <span className="driver-name">{bus.driver.name}</span>
                              <button 
                                onClick={() => unassignDriver(bus._id)}
                                className="unassign-btn"
                                title="Unassign Driver"
                              >
                                ❌
                              </button>
                            </div>
                          ) : (
                            <span className="no-driver">Not Assigned</span>
                          )}
                        </div>
                        <div className="bus-features">
                          {bus.features && bus.features.map((feature, idx) => (
                            <span key={idx} className="feature-tag">{feature}</span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="bus-actions">
                        <div className="driver-assignment-section">
                          <label>Assign Driver:</label>
                          <select 
                            onChange={(e) => assignDriver(e.target.value, bus._id)}
                            value=""
                            className="driver-select"
                          >
                            <option value="">Select Driver</option>
                            {availableDrivers
                              .filter(driver => !bus.driver || driver._id !== bus.driver._id)
                              .map(driver => (
                              <option key={driver._id} value={driver._id}>
                                {driver.name} ({driver.assignedBuses?.length || 0}/2 buses)
                              </option>
                            ))}
                          </select>
                        </div>
                        
                        <div className="bus-status">
                          <span className={`status-indicator ${bus.isAvailable ? 'available' : 'occupied'}`}>
                            {bus.isAvailable ? '🟢 Available' : '🔴 Occupied'}
                          </span>
                        </div>
                        
                        <button onClick={() => deleteBus(bus._id)} className="delete-btn">
                          Delete Bus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'drivers' && (
            <div className="drivers-management">
              <div className="add-driver-form">
                <h3>Add New Driver</h3>
                <form onSubmit={handleSubmit(onSubmitDriver)} className="driver-form">
                  <input {...register('name', { required: true })} placeholder="Driver Name" />
                  <input {...register('email', { required: true })} type="email" placeholder="Email" />
                  <input {...register('password', { required: true })} type="password" placeholder="Password" />
                  <input {...register('phone', { required: true })} placeholder="Phone Number" />
                  <button type="submit">Add Driver</button>
                </form>
              </div>

              <div className="drivers-list">
                <h3>Manage Drivers ({drivers.length})</h3>
                <div className="drivers-table">
                  {drivers.map(driver => {
                    const assignedBusesDetails = buses.filter(bus => 
                      driver.assignedBuses?.includes(bus._id)
                    );
                    
                    return (
                      <div key={driver._id} className="driver-row">
                        <div className="driver-info">
                          <h4>{driver.name}</h4>
                          <p><strong>Email:</strong> {driver.email}</p>
                          <p><strong>Phone:</strong> {driver.phone}</p>
                          <p><strong>Assigned Buses:</strong> {assignedBusesDetails.length}/2</p>
                          <div className="driver-status">
                            <span className={`status-badge ${assignedBusesDetails.length > 0 ? 'assigned' : 'available'}`}>
                              {assignedBusesDetails.length > 0 ? 'Has Assignments' : 'Available'}
                            </span>
                          </div>
                        </div>
                        
                        <div className="assigned-buses-details">
                          <h5>Assigned Buses:</h5>
                          {assignedBusesDetails.length > 0 ? (
                            <div className="assigned-buses-list">
                              {assignedBusesDetails.map(bus => (
                                <div key={bus._id} className="assigned-bus-item">
                                  <span className="bus-name">{bus.name}</span>
                                  <span className="bus-route">{bus.source} → {bus.destination}</span>
                                  <button 
                                    onClick={() => unassignDriver(bus._id)}
                                    className="small-unassign-btn"
                                    title="Unassign from this bus"
                                  >
                                    Remove
                                  </button>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="no-assignments">No buses assigned</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="bookings-management">
              <h3>Booking Management ({bookings.length} total)</h3>
              
              <div className="booking-stats">
                <div className="stat-card">
                  <h4>{bookings.filter(b => b.status === 'pending').length}</h4>
                  <p>Pending</p>
                </div>
                <div className="stat-card">
                  <h4>{bookings.filter(b => b.status === 'confirmed').length}</h4>
                  <p>Confirmed</p>
                </div>
                <div className="stat-card">
                  <h4>{bookings.filter(b => b.status === 'cancelled').length}</h4>
                  <p>Cancelled</p>
                </div>
              </div>

              <div className="bookings-table">
                {bookings.map(booking => (
                  <div key={booking._id} className="booking-row enhanced">
                    <div className="booking-info">
                      <h4>Booking #{booking._id.slice(-6)}</h4>
                      <p><strong>Customer:</strong> {booking.user?.name} ({booking.user?.email})</p>
                      <p><strong>Phone:</strong> {booking.user?.phone}</p>
                      <p><strong>Distance:</strong> {booking.tripDistance} km</p>
                      <p><strong>Total Price:</strong> ₹{booking.totalPrice}</p>
                      <p><strong>Trip Date:</strong> {new Date(booking.tripDate).toLocaleDateString()}</p>
                      <p><strong>Booked on:</strong> {new Date(booking.createdAt).toLocaleDateString()}</p>
                    </div>
                    
                    <div className="booked-buses">
                      <h5>Buses ({booking.buses?.length}):</h5>
                      {booking.buses?.map(bus => (
                        <div key={bus._id} className="booked-bus-item">
                          <div className="bus-info-compact">
                            <span className="bus-name">{bus.name} - {bus.model}</span>
                            <span className="bus-details">{bus.capacity} seats • ₹{bus.pricePerKm}/km</span>
                            <span className="bus-route">{bus.source} → {bus.destination}</span>
                            {bus.driver && (
                              <span className="assigned-driver-info">
                                🚗 Driver: {bus.driver.name}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="booking-actions">
                      <div className="status-section">
                        <span className={`status ${booking.status}`}>
                          {booking.status.toUpperCase()}
                        </span>
                      </div>
                      
                      <div className="status-controls">
                        <label>Update Status:</label>
                        <select 
                          value={booking.status}
                          onChange={(e) => updateBookingStatus(booking._id, e.target.value)}
                          className="status-select"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                      
                      {booking.status === 'pending' && (
                        <div className="quick-actions">
                          <button 
                            onClick={() => updateBookingStatus(booking._id, 'confirmed')}
                            className="confirm-btn"
                          >
                            ✅ Confirm
                          </button>
                          <button 
                            onClick={() => updateBookingStatus(booking._id, 'cancelled')}
                            className="cancel-btn"
                          >
                            ❌ Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'feedback' && (
            <div className="feedback-list">
              <h3>User Feedback ({feedback.length})</h3>
              <div className="feedback-cards">
                {feedback.map(item => (
                  <div key={item._id} className="feedback-card">
                    <div className="feedback-header">
                      <h4>{item.user?.name}</h4>
                      <div className="rating">
                        {'⭐'.repeat(item.rating)}
                      </div>
                    </div>
                    <p>{item.comment}</p>
                    {item.bus && <small>Bus: {item.bus.name}</small>}
                    <small className="feedback-date">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </small>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
