import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, Badge, Button } from 'react-bootstrap';
import { 
  FaBed, 
  FaBath, 
  FaRulerCombined, 
  FaMapMarkerAlt, 
  FaHeart, 
  FaShareAlt,
  FaEye
} from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useProperties } from '../../context/PropertyContext';
import { formatPrice, truncateText } from '../../utils/formatters';

const PropertyCard = ({ property }) => {
  const { isAuthenticated, user } = useAuth();
  const { toggleFavorite, favorites } = useProperties();
  const [isFavorite, setIsFavorite] = useState(favorites.includes(property._id));
  const [imageError, setImageError] = useState(false);

  const handleFavoriteClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      // Redirect to login or show modal
      return;
    }

    const result = await toggleFavorite(property._id);
    if (result !== null) {
      setIsFavorite(result);
    }
  };

  const handleShareClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: `Check out this property: ${property.title}`,
        url: `${window.location.origin}/properties/${property._id}`,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${window.location.origin}/properties/${property._id}`);
      // Show toast
    }
  };

  const defaultImage = 'https://via.placeholder.com/400x300?text=Property+Image';

  return (
    <Link 
      to={`/properties/${property._id}`} 
      className="text-decoration-none text-dark"
    >
      <Card className="h-100 property-card shadow-sm border-0 hover-shadow transition-all">
        <div className="position-relative">
          <Card.Img
            variant="top"
            src={imageError ? defaultImage : property.images?.[0] || defaultImage}
            alt={property.title}
            className="property-image"
            style={{ height: '250px', objectFit: 'cover' }}
            onError={() => setImageError(true)}
            loading="lazy"
          />
          
          {/* Property Badges */}
          <div className="position-absolute top-0 start-0 p-2">
            {property.isFeatured && (
              <Badge bg="warning" className="me-1">Featured</Badge>
            )}
            <Badge bg={property.status === 'for_rent' ? 'info' : 'success'}>
              {property.status === 'for_rent' ? 'For Rent' : 'For Sale'}
            </Badge>
          </div>

          {/* Action Buttons */}
          <div className="position-absolute top-0 end-0 p-2 d-flex gap-1">
            <Button
              variant="light"
              size="sm"
              className="rounded-circle shadow-sm"
              onClick={handleFavoriteClick}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <FaHeart className={isFavorite ? 'text-danger' : 'text-muted'} />
            </Button>
            <Button
              variant="light"
              size="sm"
              className="rounded-circle shadow-sm"
              onClick={handleShareClick}
              aria-label="Share property"
            >
              <FaShareAlt />
            </Button>
          </div>

          {/* Price Badge */}
          <div className="position-absolute bottom-0 start-0 w-100">
            <div className="bg-dark bg-opacity-75 text-white p-2">
              <h4 className="mb-0 fw-bold">{formatPrice(property.price)}</h4>
              {property.pricePerSqft && (
                <small className="text-muted">
                  {formatPrice(property.pricePerSqft)}/sqft
                </small>
              )}
            </div>
          </div>
        </div>

        <Card.Body className="d-flex flex-column">
          <Card.Title className="h6 mb-2 line-clamp-1">
            {truncateText(property.title, 50)}
          </Card.Title>
          
          <div className="d-flex align-items-center mb-2 text-muted">
            <FaMapMarkerAlt className="me-1" size={14} />
            <small className="line-clamp-1">{property.location.address}</small>
          </div>

          <div className="mt-auto">
            <div className="d-flex justify-content-between text-muted mb-3">
              <div className="d-flex align-items-center">
                <FaBed className="me-1" />
                <small>{property.bedrooms || 'N/A'} Beds</small>
              </div>
              <div className="d-flex align-items-center">
                <FaBath className="me-1" />
                <small>{property.bathrooms || 'N/A'} Baths</small>
              </div>
              <div className="d-flex align-items-center">
                <FaRulerCombined className="me-1" />
                <small>{property.area} sqft</small>
              </div>
            </div>

            {/* Property Type */}
            <div className="d-flex justify-content-between align-items-center">
              <Badge bg="light" text="dark" className="text-uppercase">
                {property.type.replace('_', ' ')}
              </Badge>
              
              <div className="d-flex align-items-center text-muted">
                <FaEye className="me-1" size={12} />
                <small>{property.views || 0} views</small>
              </div>
            </div>
          </div>
        </Card.Body>

        <Card.Footer className="bg-transparent border-top-0 pt-0">
          <small className="text-muted">
            Listed {new Date(property.createdAt).toLocaleDateString()}
          </small>
        </Card.Footer>
      </Card>
    </Link>
  );
};

export default PropertyCard;