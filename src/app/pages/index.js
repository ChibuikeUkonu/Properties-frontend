import { useState, useEffect } from 'react';
import Head from 'next/head';
import PropertyCard from '../../components/PropertyCard';
import SearchFilters from '../../components/SearchFilters';
import { propertyAPI } from '../utils/api';

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    fetchProperties();
  }, [filters]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const data = await propertyAPI.getProperties(filters);
      setProperties(data);
      setError(null);
    } catch (err) {
      setError('Failed to load properties');
      console.error('Error fetching properties:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div>
      <Head>
        <title>Property Finder - Find Your Dream Home</title>
        <meta name="description" content="Find your perfect property" />
      </Head>

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <h1>Find Your Dream Property</h1>
            <p>Discover the perfect home from our extensive collection</p>
          </div>
        </section>

        {/* Search Filters */}
        <section className="filters-section">
          <SearchFilters onFilterChange={handleFilterChange} />
        </section>

        {/* Properties Grid */}
        <section className="properties-section">
          <div className="container">
            {loading && <div className="loading">Loading properties...</div>}
            
            {error && (
              <div className="error">
                {error}
                <button onClick={fetchProperties} className="retry-btn">
                  Try Again
                </button>
              </div>
            )}

            {!loading && !error && (
              <>
                <h2>Featured Properties</h2>
                <div className="properties-grid">
                  {properties.length > 0 ? (
                    properties.map(property => (
                      <PropertyCard key={property._id} property={property} />
                    ))
                  ) : (
                    <div className="no-properties">
                      No properties found matching your criteria.
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}