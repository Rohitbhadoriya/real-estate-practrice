import React, { useState } from 'react';
import { Form, Button, Card, Row, Col, Accordion } from 'react-bootstrap';
import { FaFilter, FaRupeeSign } from 'react-icons/fa';

const PropertyFilters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    propertyType: '',
    status: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: '',
    amenities: [],
    location: ''
  });

  const propertyTypes = ['Apartment', 'House', 'Villa', 'Flat', 'Commercial', 'Land'];
  const statuses = ['For Sale', 'For Rent', 'For Lease'];
  const bedroomOptions = ['1', '2', '3', '4', '5+'];
  const bathroomOptions = ['1', '2', '3', '4+'];
  const locations = ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Chennai', 'Hyderabad', 'Goa'];

  const handleChange = (name, value) => {
    const newFilters = {
      ...filters,
      [name]: value
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleAmenityChange = (amenity) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter(a => a !== amenity)
      : [...filters.amenities, amenity];
    
    const newFilters = {
      ...filters,
      amenities: newAmenities
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriceChange = (type, value) => {
    const newFilters = {
      ...filters,
      [type]: value
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const resetFilters = () => {
    const resetFilters = {
      propertyType: '',
      status: '',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      bathrooms: '',
      amenities: [],
      location: ''
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <Card className="shadow-sm">
      <Card.Header className="bg-white">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">
            <FaFilter className="me-2" />
            Filters
          </h5>
          <Button 
            variant="link" 
            size="sm" 
            onClick={resetFilters}
            className="text-decoration-none"
          >
            Clear All
          </Button>
        </div>
      </Card.Header>
      <Card.Body>
        <Accordion defaultActiveKey="0">
          {/* Property Type */}
          <Accordion.Item eventKey="0">
            <Accordion.Header>Property Type</Accordion.Header>
            <Accordion.Body>
              <div className="d-flex flex-wrap gap-2">
                {propertyTypes.map((type) => (
                  <Button
                    key={type}
                    variant={filters.propertyType === type ? 'primary' : 'outline-primary'}
                    size="sm"
                    onClick={() => handleChange('propertyType', type)}
                    className="flex-grow-1"
                  >
                    {type}
                  </Button>
                ))}
              </div>
            </Accordion.Body>
          </Accordion.Item>

          {/* Status */}
          <Accordion.Item eventKey="1">
            <Accordion.Header>Status</Accordion.Header>
            <Accordion.Body>
              <div className="d-flex flex-wrap gap-2">
                {statuses.map((status) => (
                  <Button
                    key={status}
                    variant={filters.status === status ? 'success' : 'outline-success'}
                    size="sm"
                    onClick={() => handleChange('status', status)}
                    className="flex-grow-1"
                  >
                    {status}
                  </Button>
                ))}
              </div>
            </Accordion.Body>
          </Accordion.Item>

          {/* Price Range */}
          <Accordion.Item eventKey="2">
            <Accordion.Header>Price Range</Accordion.Header>
            <Accordion.Body>
              <Row className="g-2">
                <Col>
                  <Form.Group>
                    <Form.Label>
                      <FaRupeeSign className="me-1" />
                      Min Price
                    </Form.Label>
                    <Form.Control
                      type="number"
                      placeholder="Min"
                      value={filters.minPrice}
                      onChange={(e) => handlePriceChange('minPrice', e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col>
                  <Form.Group>
                    <Form.Label>
                      <FaRupeeSign className="me-1" />
                      Max Price
                    </Form.Label>
                    <Form.Control
                      type="number"
                      placeholder="Max"
                      value={filters.maxPrice}
                      onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
                    />
                  </Form.Group>
                </Col>
              </Row>
              <div className="mt-3">
                <Form.Range
                  min="0"
                  max="100000000"
                  value={filters.maxPrice || 0}
                  onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
                />
                <div className="d-flex justify-content-between mt-1">
                  <small>₹0</small>
                  <small>₹10Cr</small>
                </div>
              </div>
            </Accordion.Body>
          </Accordion.Item>

          {/* Bedrooms & Bathrooms */}
          <Accordion.Item eventKey="3">
            <Accordion.Header>Bedrooms & Bathrooms</Accordion.Header>
            <Accordion.Body>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Bedrooms</Form.Label>
                    <div className="d-flex flex-wrap gap-2">
                      {bedroomOptions.map((option) => (
                        <Button
                          key={option}
                          variant={filters.bedrooms === option ? 'primary' : 'outline-primary'}
                          size="sm"
                          onClick={() => handleChange('bedrooms', option)}
                        >
                          {option}
                        </Button>
                      ))}
                    </div>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Bathrooms</Form.Label>
                    <div className="d-flex flex-wrap gap-2">
                      {bathroomOptions.map((option) => (
                        <Button
                          key={option}
                          variant={filters.bathrooms === option ? 'primary' : 'outline-primary'}
                          size="sm"
                          onClick={() => handleChange('bathrooms', option)}
                        >
                          {option}
                        </Button>
                      ))}
                    </div>
                  </Form.Group>
                </Col>
              </Row>
            </Accordion.Body>
          </Accordion.Item>

          {/* Location */}
          <Accordion.Item eventKey="4">
            <Accordion.Header>Location</Accordion.Header>
            <Accordion.Body>
              <Form.Group>
                <Form.Select
                  value={filters.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                >
                  <option value="">Select Location</option>
                  {locations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Accordion.Body>
          </Accordion.Item>

          {/* Amenities */}
          <Accordion.Item eventKey="5">
            <Accordion.Header>Amenities</Accordion.Header>
            <Accordion.Body>
              <div className="row">
                {['Swimming Pool', 'Gym', 'Parking', 'Security', 'Garden', 'Lift', 'Power Backup', 'Water Supply'].map((amenity) => (
                  <div key={amenity} className="col-6 mb-2">
                    <Form.Check
                      type="checkbox"
                      id={`amenity-${amenity}`}
                      label={amenity}
                      checked={filters.amenities.includes(amenity)}
                      onChange={() => handleAmenityChange(amenity)}
                    />
                  </div>
                ))}
              </div>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>

        <div className="d-grid mt-3">
          <Button variant="primary" onClick={() => onFilterChange(filters)}>
            Apply Filters
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default PropertyFilters;