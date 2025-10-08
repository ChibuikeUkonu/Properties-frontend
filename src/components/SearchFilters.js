import { useState } from 'react';

export default function SearchFilters({ onFilterChange }) {
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: '',
    propertyType: '',
    location: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilterChange(filters);
  };

  return (
    <div className="search-filters">
      <form onSubmit={handleSubmit} className="filter-form">
        <div className="filter-grid">
          <div className="filter-group">
            <label>Location</label>
            <input
              type="text"
              name="location"
              value={filters.location}
              onChange={handleChange}
              placeholder="City, State, or ZIP"
            />
          </div>

          <div className="filter-group">
            <label>Min Price</label>
            <select name="minPrice" value={filters.minPrice} onChange={handleChange}>
              <option value="">Any</option>
              <option value="100000">$100,000</option>
              <option value="200000">$200,000</option>
              <option value="300000">$300,000</option>
              <option value="500000">$500,000</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Max Price</label>
            <select name="maxPrice" value={filters.maxPrice} onChange={handleChange}>
              <option value="">Any</option>
              <option value="300000">$300,000</option>
              <option value="500000">$500,000</option>
              <option value="750000">$750,000</option>
              <option value="1000000">$1,000,000</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Bedrooms</label>
            <select name="bedrooms" value={filters.bedrooms} onChange={handleChange}>
              <option value="">Any</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Bathrooms</label>
            <select name="bathrooms" value={filters.bathrooms} onChange={handleChange}>
              <option value="">Any</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Property Type</label>
            <select name="propertyType" value={filters.propertyType} onChange={handleChange}>
              <option value="">Any</option>
              <option value="house">House</option>
              <option value="apartment">Apartment</option>
              <option value="condo">Condo</option>
              <option value="townhouse">Townhouse</option>
            </select>
          </div>
        </div>

        <button type="submit" className="search-btn">
          Search Properties
        </button>
      </form>
    </div>
  );
}