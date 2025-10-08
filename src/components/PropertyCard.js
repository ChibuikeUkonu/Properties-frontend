import Link from 'next/link';
import Image from 'next/image';

export default function PropertyCard({ property }) {
  return (
    <div className="property-card">
      <div className="property-image">
        <Image
          src={property.images?.[0] || '/default-property.jpg'}
          alt={property.title}
          width={400}
          height={300}
          objectFit="cover"
        />
        <div className="property-price">${property.price.toLocaleString()}</div>
      </div>
      
      <div className="property-content">
        <h3 className="property-title">{property.title}</h3>
        <p className="property-location">
          {property.location?.city}, {property.location?.state}
        </p>
        
        <div className="property-features">
          <span>{property.bedrooms} BD</span>
          <span>{property.bathrooms} BA</span>
          <span>{property.squareFootage} sq ft</span>
        </div>
        
        <p className="property-description">
          {property.description?.substring(0, 100)}...
        </p>
        
        <Link href={`/properties/${property._id}`}>
          <a className="view-details-btn">View Details</a>
        </Link>
      </div>
    </div>
  );
}