import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BusCard from '../components/BusCard';

const BrowseBuses = () => {
  const [buses, setBuses] = useState([]);
  const [allBuses, setAllBuses] = useState([]);
  const [filters, setFilters] = useState({
    capacity: '',
    maxPrice: '',
    features: '',
    source: '',
    destination: '',
    mileage: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAllBuses();
  }, []);

  useEffect(() => {
    filterBuses();
  }, [filters, allBuses]);

  const fetchAllBuses = async () => {
    try {
      const res = await axios.get('/api/buses');
      setAllBuses(res.data);
      setBuses(res.data); // Show all buses initially
      setLoading(false);
    } catch (error) {
      console.error('Error fetching buses:', error);
      setError('Error fetching buses. Please try again.');
      setLoading(false);
    }
  };

  const filterBuses = () => {
    if (!allBuses.length) return;

    let filteredBuses = [...allBuses];

    // Apply filters
    if (filters.capacity) {
      filteredBuses = filteredBuses.filter(bus => 
        bus.capacity >= parseInt(filters.capacity)
      );
    }

    if (filters.maxPrice) {
      filteredBuses = filteredBuses.filter(bus => 
        bus.pricePerKm <= parseFloat(filters.maxPrice)
      );
    }

    if (filters.features) {
      const featuresArray = filters.features.split(',').map(f => f.trim());
      filteredBuses = filteredBuses.filter(bus =>
        featuresArray.some(feature => 
          bus.features.some(busFeature => 
            busFeature.toLowerCase().includes(feature.toLowerCase())
          )
        )
      );
    }

    if (filters.source) {
      filteredBuses = filteredBuses.filter(bus =>
        bus.source.toLowerCase().includes(filters.source.toLowerCase())
      );
    }

    if (filters.destination) {
      filteredBuses = filteredBuses.filter(bus =>
        bus.destination.toLowerCase().includes(filters.destination.toLowerCase())
      );
    }

    if (filters.mileage) {
      filteredBuses = filteredBuses.filter(bus => 
        bus.mileage >= parseFloat(filters.mileage)
      );
    }

    setBuses(filteredBuses);
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const clearFilters = () => {
    setFilters({
      capacity: '',
      maxPrice: '',
      features: '',
      source: '',
      destination: '',
      mileage: ''
    });
  };

  if (loading) return <div className="loading">Loading buses...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="browse-buses">
      <div className="container">
        <div className="filters-section">
          <h2>Find Your Perfect Bus</h2>
          <div className="filters">
            <input
              type="number"
              name="capacity"
              placeholder="Min Capacity"
              value={filters.capacity}
              onChange={handleFilterChange}
            />
            <input
              type="number"
              name="maxPrice"
              placeholder="Max Price/km"
              value={filters.maxPrice}
              onChange={handleFilterChange}
            />
            <input
              type="number"
              name="mileage"
              placeholder="Min Mileage"
              value={filters.mileage}
              onChange={handleFilterChange}
            />
            <input
              type="text"
              name="features"
              placeholder="Features (AC,Wi-Fi)"
              value={filters.features}
              onChange={handleFilterChange}
            />
            <input
              type="text"
              name="source"
              placeholder="Source"
              value={filters.source}
              onChange={handleFilterChange}
            />
            <input
              type="text"
              name="destination"
              placeholder="Destination"
              value={filters.destination}
              onChange={handleFilterChange}
            />
            <button onClick={clearFilters} className="clear-filters-btn">
              Clear All Filters
            </button>
          </div>
        </div>

        <div className="results-section">
          <div className="results-header">
            <h3>Available Buses ({buses.length} found)</h3>
          </div>
          
          <div className="buses-grid">
            {buses.length === 0 ? (
              <div className="no-buses">
                <p>No buses found matching your criteria.</p>
                <button onClick={clearFilters} className="cta-button">
                  Clear Filters
                </button>
              </div>
            ) : (
              buses.map(bus => <BusCard key={bus._id} bus={bus} />)
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowseBuses;
