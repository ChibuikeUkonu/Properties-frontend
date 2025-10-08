import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { propertyAPI } from '../../utils/api';

export default function PropertyDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      fetchProperty();
    }
  }, [id]);

  const fetchProperty = async () => {
    try {
      setLoading(true);
      const data = await propertyAPI.getPropertyById(id);
      setProperty(data);
      setError(null);
    } catch (err) {
      setError('Property not found');
      console.error('Error fetching property:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading property details...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!property) return <div>Property not found</div>;

  return (
    <div>
      <Head>
        <title>{property.title} - Property Finder</title>
        <meta name="description" content={property.description} />
      </Head>

      <main>
        <div className="property-detail">
          {/* Image Gallery */}
          <div className="property-gallery">
            {property.images && property.images.length > 0 ? (
              property.images.map((image, index) => (
                <Image
                  key={index}
                  src={image}
                  alt={`${property.title} - Image ${index + 1}`}
                  width={800}
                  height={600}
                  objectFit="cover"
                />
              ))
            ) : (
              <Image
                src="/default-property.jpg"
                alt="Default property image"
                width={800}
                height={600}
                objectFit="cover"
              />
            )}
          </div>

          {/* Property Info */}
          <div className="property-info">
            <h1>{property.title}</h1>
            <p className="property-location">
              {property.location?.address}, {property.location?.city}, {property.location?.state} {property.location?.zipCode}
            </p>
            
            <div className="property-price">${property.price.toLocaleString()}</div>
            
            <div className="property-features">
              <div className="feature">
                <span className="label">Bedrooms:</span>
                <span className="value">{property.bedrooms}</span>
              </div>
              <div className="feature">
                <span className="label">Bathrooms:</span>
                <span className="value">{property.bathrooms}</span>
              </div>
              <div className="feature">
                <span className="label">Square Feet:</span>
                <span className="value">{property.squareFootage}</span>
              </div>
              <div className="feature">
                <span className="label">Property Type:</span>
                <span className="value">{property.propertyType}</span>
              </div>
            </div>

            <div className="property-description">
              <h3>Description</h3>
              <p>{property.description}</p>
            </div>

            {/* Additional Details */}
            {property.features && property.features.length > 0 && (
              <div className="property-amenities">
                <h3>Features & Amenities</h3>
                <ul>
                  {property.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="contact-section">
              <h3>Interested in this property?</h3>
              <button className="contact-btn">Contact Agent</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}