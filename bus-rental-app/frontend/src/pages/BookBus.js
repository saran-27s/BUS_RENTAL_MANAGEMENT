import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const BookBus = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [bus, setBus] = useState(null);
  const [totalPrice, setTotalPrice] = useState(0);
  const { register, handleSubmit, watch } = useForm();

  const tripDistance = watch('tripDistance');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchBus();
  }, [id, isAuthenticated]);

  useEffect(() => {
    if (bus && tripDistance) {
      setTotalPrice(bus.pricePerKm * parseFloat(tripDistance));
    }
  }, [bus, tripDistance]);

  const fetchBus = async () => {
    try {
      const res = await axios.get(`/api/buses/${id}`);
      setBus(res.data);
    } catch (error) {
      console.error('Error fetching bus:', error);
    }
  };

  const onSubmit = async (data) => {
    try {
      await axios.post('/api/bookings', {
        buses: [id],
        tripDistance: parseFloat(data.tripDistance),
        tripDate: data.tripDate
      });
      
      alert('Booking confirmed successfully!');
      navigate('/my-bookings');
    } catch (error) {
      alert('Error creating booking: ' + error.response.data.message);
    }
  };

  if (!bus) return <div className="loading">Loading...</div>;

  return (
    <div className="book-bus">
      <div className="bus-details-section">
        <img src={bus.image} alt={bus.name} className="bus-detail-image" />
        <div className="bus-info-detail">
          <h2>{bus.name} - {bus.model}</h2>
          <div className="bus-specs">
            <p><strong>Capacity:</strong> {bus.capacity} passengers</p>
            <p><strong>Price:</strong> ₹{bus.pricePerKm} per km</p>
            <p><strong>Mileage:</strong> {bus.mileage} km/l</p>
            <p><strong>Route:</strong> {bus.source} → {bus.destination}</p>
            <p><strong>Features:</strong> {bus.features.join(', ')}</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="booking-form">
        <h3>Book This Bus</h3>
        
        <div className="form-group">
          <label>Trip Distance (km)</label>
          <input
            type="number"
            step="0.1"
            {...register('tripDistance', { required: true, min: 1 })}
            placeholder="Enter distance in kilometers"
          />
        </div>

        <div className="form-group">
          <label>Trip Date</label>
          <input
            type="date"
            {...register('tripDate', { required: true })}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        {totalPrice > 0 && (
          <div className="price-summary">
            <h4>Total Price: ₹{totalPrice.toFixed(2)}</h4>
            <p>({tripDistance} km × ₹{bus.pricePerKm}/km)</p>
          </div>
        )}

        <button type="submit" className="confirm-booking-btn">
          Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default BookBus;
