import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { FaHeart, FaTrash, FaPhone, FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([
    { 
      id: 1, 
      title: '3 BHK Luxury Apartment', 
      price: '₹75,00,000', 
      location: 'Mumbai, Maharashtra',
      type: 'Apartment',
      bedrooms: 3,
      bathrooms: 2,
      area: '1500 sq.ft.',
      image: 'https://via.placeholder.com/400x300?text=Apartment',
      addedDate: '2024-01-15'
    },
    { 
      id: 2, 
      title: '2 BHK Flat in Prime Location', 
      price: '₹45,00,000', 
      location: 'Pune, Maharashtra',
      type: 'Flat',
      bedrooms: 2,
      bathrooms: 2,
      area: '1200 sq.ft.',
      image: 'https://via.placeholder.com/400x300?text=Flat',
      addedDate: '2024-01-18'
    },
    { 
      id: 3, 
      title: 'Modern Villa with Garden', 
      price: '₹1,20,00,000', 
      location: 'Goa',
      type: 'Villa',
      bedrooms: 4,
      bathrooms: 3,
      area: '2500 sq.ft.',
      image: 'https://via.placeholder.com/400x300?text=Villa',
      addedDate: '2024-01-20'
    }
  ]);

  const removeFavorite = (id) => {
    setFavorites(favorites.filter(fav => fav.id !== id));
    toast.success('Removed from favorites');
  };

  const clearAll = () => {
    if (favorites.length === 0) return;
    if (window.confirm('Remove all properties from favorites?')) {
      setFavorites([]);
      toast.success('All favorites cleared');
    }
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="fw-bold">My Favorites</h1>
              <p className="text-muted">
                <FaHeart className="text-danger me-2" />
                {favorites.length} properties saved
              </p>
            </div>
            {favorites.length > 0 && (
              <Button variant="outline-danger" onClick={clearAll}>
                <FaTrash className="me-2" />
                Clear All
              </Button>
            )}
          </div>
        </Col>
      </Row>

      {favorites.length === 0 ? (
        <Card className="shadow-sm text-center py-5">
          <Card.Body>
            <FaHeart className="text-muted fs-1 mb-3" />
            <h4 className="mb-3">No Favorites Yet</h4>
            <p className="text-muted mb-4">
              Save properties you like by clicking the heart icon
            </p>
            <Button variant="primary" as={Link} to="/properties">
              Browse Properties
            </Button>
          </Card.Body>
        </Card>
      ) : (
        <Row>
          {favorites.map((property) => (
            <Col lg={4} md={6} key={property.id} className="mb-4">
              <Card className="shadow-sm h-100">
                <Card.Img 
                  variant="top" 
                  src={property.image}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <Badge bg="light" text="dark">{property.type}</Badge>
                    <Button 
                      variant="link" 
                      className="p-0"
                      onClick={() => removeFavorite(property.id)}
                    >
                      <FaHeart className="text-danger fs-5" />
                    </Button>
                  </div>
                  
                  <h5 className="mb-2">{property.title}</h5>
                  <p className="text-muted mb-2">
                    <FaMapMarkerAlt className="me-2" />
                    {property.location}
                  </p>
                  
                  <div className="d-flex justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                      <FaBed className="me-2 text-muted" />
                      <span>{property.bedrooms} Beds</span>
                    </div>
                    <div className="d-flex align-items-center">
                      <FaBath className="me-2 text-muted" />
                      <span>{property.bathrooms} Baths</span>
                    </div>
                    <div className="d-flex align-items-center">
                      <FaRulerCombined className="me-2 text-muted" />
                      <span>{property.area}</span>
                    </div>
                  </div>
                  
                  <div className="d-flex justify-content-between align-items-center">
                    <h4 className="text-primary mb-0">{property.price}</h4>
                    <small className="text-muted">Added: {property.addedDate}</small>
                  </div>
                </Card.Body>
                <Card.Footer className="bg-white border-0">
                  <div className="d-grid gap-2">
                    <Button variant="outline-primary" as={Link} to={`/properties/${property.id}`}>
                      View Details
                    </Button>
                    <Button variant="primary">
                      <FaPhone className="me-2" />
                      Contact Owner
                    </Button>
                  </div>
                </Card.Footer>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {favorites.length > 0 && (
        <Row className="mt-4">
          <Col>
            <Card className="shadow-sm">
              <Card.Body>
                <h5 className="mb-3">Next Steps</h5>
                <Row>
                  <Col md={4} className="mb-3">
                    <div className="text-center p-3 border rounded">
                      <div className="fs-4 mb-2">1</div>
                      <h6>Compare Properties</h6>
                      <small className="text-muted">Compare features and prices</small>
                    </div>
                  </Col>
                  <Col md={4} className="mb-3">
                    <div className="text-center p-3 border rounded">
                      <div className="fs-4 mb-2">2</div>
                      <h6>Schedule Visits</h6>
                      <small className="text-muted">Book property viewings</small>
                    </div>
                  </Col>
                  <Col md={4} className="mb-3">
                    <div className="text-center p-3 border rounded">
                      <div className="fs-4 mb-2">3</div>
                      <h6>Make Enquiry</h6>
                      <small className="text-muted">Contact owners directly</small>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default FavoritesPage;