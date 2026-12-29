import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { FaSave, FaArrowLeft } from 'react-icons/fa';
import toast from 'react-hot-toast';

const EditPropertyPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'apartment',
    status: 'sale',
    price: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    areaUnit: 'sq.ft.',
    location: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    amenities: []
  });

  useEffect(() => {
    // Fetch property data
    const fetchProperty = async () => {
      setLoading(true);
      try {
        // Mock data for demo
        const mockProperty = {
          title: '3 BHK Luxury Apartment',
          description: 'Beautiful apartment with modern amenities',
          type: 'apartment',
          status: 'sale',
          price: '7500000',
          bedrooms: '3',
          bathrooms: '2',
          area: '1500',
          areaUnit: 'sq.ft.',
          location: 'Andheri West, Mumbai',
          address: '123 Main Street, Andheri West',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
          amenities: ['Swimming Pool', 'Gym', 'Parking', 'Security']
        };
        
        setTimeout(() => {
          setFormData(mockProperty);
          setLoading(false);
        }, 500);
      } catch (error) {
        toast.error('Failed to load property');
        navigate('/my-properties');
      }
    };

    fetchProperty();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Property updated successfully!');
      navigate('/my-properties');
    } catch (error) {
      toast.error('Failed to update property');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading property details...</p>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <div className="d-flex align-items-center">
            <Button 
              variant="link" 
              onClick={() => navigate('/my-properties')}
              className="me-3"
            >
              <FaArrowLeft />
            </Button>
            <div>
              <h1 className="fw-bold">Edit Property</h1>
              <p className="text-muted">Update property details for ID: {id}</p>
            </div>
          </div>
        </Col>
      </Row>

      <Form onSubmit={handleSubmit}>
        <Row>
          <Col lg={8}>
            <Card className="shadow-sm mb-4">
              <Card.Body>
                <h5 className="mb-4">Basic Information</h5>
                
                <Form.Group className="mb-3">
                  <Form.Label>Property Title *</Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Description *</Form.Label>
                  <Form.Control
                    as="textarea"
                    name="description"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Property Type *</Form.Label>
                      <Form.Select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        required
                      >
                        <option value="apartment">Apartment</option>
                        <option value="house">House</option>
                        <option value="villa">Villa</option>
                        <option value="flat">Flat</option>
                        <option value="commercial">Commercial</option>
                        <option value="land">Land</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Status *</Form.Label>
                      <Form.Select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        required
                      >
                        <option value="sale">For Sale</option>
                        <option value="rent">For Rent</option>
                        <option value="lease">For Lease</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Price (₹) *</Form.Label>
                      <Form.Control
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Bedrooms</Form.Label>
                      <Form.Select
                        name="bedrooms"
                        value={formData.bedrooms}
                        onChange={handleChange}
                      >
                        <option value="">Select</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5+">5+</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Bathrooms</Form.Label>
                      <Form.Select
                        name="bathrooms"
                        value={formData.bathrooms}
                        onChange={handleChange}
                      >
                        <option value="">Select</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4+">4+</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="shadow-sm">
              <Card.Body>
                <h5 className="mb-4">Update Property</h5>
                
                <Alert variant="info">
                  <small>
                    Changes will be reviewed if major modifications are made.
                  </small>
                </Alert>
                
                <div className="d-grid gap-2">
                  <Button 
                    variant="primary" 
                    type="submit"
                    disabled={saving}
                    size="lg"
                  >
                    <FaSave className="me-2" />
                    {saving ? 'Saving...' : 'Save Changes'}
                  </Button>
                  
                  <Button 
                    variant="outline-secondary"
                    onClick={() => navigate('/my-properties')}
                  >
                    Cancel
                  </Button>
                </div>

                <div className="mt-4 pt-4 border-top">
                  <h6>Property Statistics</h6>
                  <ul className="list-unstyled mb-0">
                    <li className="mb-1">Views: 245</li>
                    <li className="mb-1">Enquiries: 12</li>
                    <li className="mb-1">Last Updated: 2 days ago</li>
                    <li>Status: Active</li>
                  </ul>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Form>
    </Container>
  );
};

export default EditPropertyPage;