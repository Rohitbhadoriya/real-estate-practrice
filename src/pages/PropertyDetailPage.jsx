import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Button, Card, Badge, Carousel } from 'react-bootstrap';
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaPhone, FaEnvelope, FaHeart, FaShare } from 'react-icons/fa';
import toast from 'react-hot-toast';

const PropertyDetailPage = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    // Mock data for now
    const mockProperty = {
      id: id,
      title: 'Beautiful 3 BHK Apartment in Prime Location',
      description: 'Spacious apartment with modern amenities, located in a prime residential area.',
      price: '₹75,00,000',
      type: 'apartment',
      status: 'sale',
      bedrooms: 3,
      bathrooms: 2,
      area: '1500',
      areaUnit: 'sq.ft.',
      location: 'Mumbai, Maharashtra',
      address: '123 Main Street, Andheri West',
      amenities: ['Swimming Pool', 'Gym', 'Parking', 'Security', 'Garden'],
      images: [
        'https://via.placeholder.com/800x400?text=Property+Image+1',
        'https://via.placeholder.com/800x400?text=Property+Image+2',
        'https://via.placeholder.com/800x400?text=Property+Image+3'
      ],
      owner: {
        name: 'John Doe',
        phone: '+91 9876543210',
        email: 'john@example.com',
        verified: true
      }
    };

    setTimeout(() => {
      setProperty(mockProperty);
      setLoading(false);
    }, 500);
  }, [id]);

  const handleContactOwner = () => {
    toast.success('Contact information sent to your email!');
  };

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites');
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row>
        <Col lg={8}>
          <Carousel className="mb-4">
            {property.images.map((img, index) => (
              <Carousel.Item key={index}>
                <img
                  className="d-block w-100 rounded"
                  src={img}
                  alt={`Property ${index + 1}`}
                  style={{ height: '500px', objectFit: 'cover' }}
                />
              </Carousel.Item>
            ))}
          </Carousel>

          <Card className="mb-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h2>{property.title}</h2>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <Badge bg="success">{property.type}</Badge>
                    <Badge bg="info">{property.status}</Badge>
                    <span className="text-muted">
                      <FaMapMarkerAlt className="me-1" />
                      {property.location}
                    </span>
                  </div>
                </div>
                <div className="d-flex gap-2">
                  <Button variant="outline-primary" onClick={handleFavorite}>
                    <FaHeart className={isFavorite ? 'text-danger' : ''} />
                  </Button>
                  <Button variant="outline-secondary">
                    <FaShare />
                  </Button>
                </div>
              </div>

              <div className="d-flex gap-4 mb-4">
                <div className="d-flex align-items-center">
                  <FaBed className="text-primary fs-4 me-2" />
                  <div>
                    <div className="fw-bold">{property.bedrooms}</div>
                    <small className="text-muted">Bedrooms</small>
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <FaBath className="text-primary fs-4 me-2" />
                  <div>
                    <div className="fw-bold">{property.bathrooms}</div>
                    <small className="text-muted">Bathrooms</small>
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <FaRulerCombined className="text-primary fs-4 me-2" />
                  <div>
                    <div className="fw-bold">{property.area} {property.areaUnit}</div>
                    <small className="text-muted">Area</small>
                  </div>
                </div>
              </div>

              <h4 className="mb-3">Description</h4>
              <p className="text-muted">{property.description}</p>

              <h4 className="mb-3">Amenities</h4>
              <div className="d-flex flex-wrap gap-2">
                {property.amenities.map((amenity, index) => (
                  <Badge key={index} bg="light" text="dark" className="p-2">
                    {amenity}
                  </Badge>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="sticky-top" style={{ top: '20px' }}>
            <Card.Body>
              <h3 className="text-primary mb-3">{property.price}</h3>
              
              <Button variant="primary" size="lg" className="w-100 mb-3" onClick={handleContactOwner}>
                Contact Owner
              </Button>

              <Card className="mb-3">
                <Card.Body>
                  <h5>Owner Information</h5>
                  <p className="mb-1">
                    <strong>{property.owner.name}</strong>
                    {property.owner.verified && (
                      <Badge bg="success" className="ms-2">Verified</Badge>
                    )}
                  </p>
                  <p className="mb-1">
                    <FaPhone className="me-2" />
                    {property.owner.phone}
                  </p>
                  <p className="mb-0">
                    <FaEnvelope className="me-2" />
                    {property.owner.email}
                  </p>
                </Card.Body>
              </Card>

              <div className="text-center">
                <small className="text-muted">
                  Property ID: {property.id} • Posted: 2 days ago
                </small>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default PropertyDetailPage;