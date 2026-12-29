import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Form, Modal } from 'react-bootstrap';
import { FaCheck, FaTimes, FaEye, FaFilter, FaSearch } from 'react-icons/fa';
import toast from 'react-hot-toast';

const PropertyModerationPage = () => {
  const [properties, setProperties] = useState([
    { 
      id: 1, 
      title: '3 BHK Luxury Apartment', 
      owner: 'John Doe',
      price: '₹75,00,000',
      type: 'Apartment',
      status: 'pending',
      submitted: '2024-01-22',
      location: 'Mumbai'
    },
    { 
      id: 2, 
      title: '2 BHK Flat in Pune', 
      owner: 'Jane Smith',
      price: '₹45,00,000',
      type: 'Flat',
      status: 'approved',
      submitted: '2024-01-21',
      location: 'Pune'
    },
    { 
      id: 3, 
      title: 'Commercial Space Mumbai', 
      owner: 'Robert Johnson',
      price: '₹2,50,00,000',
      type: 'Commercial',
      status: 'rejected',
      submitted: '2024-01-20',
      location: 'Mumbai'
    },
    { 
      id: 4, 
      title: 'Villa in Goa', 
      owner: 'Alice Brown',
      price: '₹1,20,00,000',
      type: 'Villa',
      status: 'pending',
      submitted: '2024-01-19',
      location: 'Goa'
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved': return <Badge bg="success">Approved</Badge>;
      case 'pending': return <Badge bg="warning">Pending</Badge>;
      case 'rejected': return <Badge bg="danger">Rejected</Badge>;
      default: return <Badge bg="secondary">Unknown</Badge>;
    }
  };

  const filteredProperties = filter === 'all' 
    ? properties 
    : properties.filter(p => p.status === filter);

  const approveProperty = (id) => {
    setProperties(properties.map(p => 
      p.id === id ? { ...p, status: 'approved' } : p
    ));
    toast.success('Property approved');
  };

  const rejectProperty = (id) => {
    if (!rejectionReason.trim()) {
      toast.error('Please provide a rejection reason');
      return;
    }
    
    setProperties(properties.map(p => 
      p.id === id ? { ...p, status: 'rejected' } : p
    ));
    toast.error('Property rejected');
    setRejectionReason('');
  };

  const viewDetails = (property) => {
    setSelectedProperty(property);
    setShowDetailsModal(true);
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1 className="fw-bold">Property Moderation</h1>
          <p className="text-muted">Review and moderate property listings</p>
        </Col>
      </Row>

      {/* Filters */}
      <Card className="shadow-sm mb-4">
        <Card.Body>
          <Row className="g-3">
            <Col md={6}>
              <Form.Group>
                <div className="input-group">
                  <Form.Control
                    type="text"
                    placeholder="Search properties..."
                  />
                  <Button variant="outline-secondary">
                    <FaSearch />
                  </Button>
                </div>
              </Form.Group>
            </Col>
            <Col md={6}>
              <div className="d-flex gap-2">
                <Button 
                  variant={filter === 'all' ? 'primary' : 'outline-primary'}
                  onClick={() => setFilter('all')}
                >
                  All ({properties.length})
                </Button>
                <Button 
                  variant={filter === 'pending' ? 'warning' : 'outline-warning'}
                  onClick={() => setFilter('pending')}
                >
                  Pending ({properties.filter(p => p.status === 'pending').length})
                </Button>
                <Button 
                  variant={filter === 'approved' ? 'success' : 'outline-success'}
                  onClick={() => setFilter('approved')}
                >
                  Approved ({properties.filter(p => p.status === 'approved').length})
                </Button>
                <Button 
                  variant={filter === 'rejected' ? 'danger' : 'outline-danger'}
                  onClick={() => setFilter('rejected')}
                >
                  Rejected ({properties.filter(p => p.status === 'rejected').length})
                </Button>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Properties Table */}
      <Card className="shadow-sm">
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover className="mb-0">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Owner</th>
                  <th>Location</th>
                  <th>Type</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Submitted</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProperties.map((property) => (
                  <tr key={property.id}>
                    <td>
                      <strong>{property.title}</strong>
                      <div className="small text-muted">ID: {property.id}</div>
                    </td>
                    <td>{property.owner}</td>
                    <td>{property.location}</td>
                    <td>{property.type}</td>
                    <td>{property.price}</td>
                    <td>{getStatusBadge(property.status)}</td>
                    <td>{property.submitted}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button 
                          variant="outline-primary" 
                          size="sm"
                          onClick={() => viewDetails(property)}
                        >
                          <FaEye />
                        </Button>
                        <Button 
                          variant="outline-success" 
                          size="sm"
                          onClick={() => approveProperty(property.id)}
                          disabled={property.status === 'approved'}
                        >
                          <FaCheck />
                        </Button>
                        <Button 
                          variant="outline-danger" 
                          size="sm"
                          onClick={() => {
                            setSelectedProperty(property);
                            setRejectionReason('');
                          }}
                          disabled={property.status === 'rejected'}
                        >
                          <FaTimes />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>

      {/* Stats */}
      <Row className="mt-4">
        <Col>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <h5 className="mb-3">Moderation Guidelines</h5>
              <ul className="mb-0">
                <li>Verify property images are clear and relevant</li>
                <li>Check for accurate pricing information</li>
                <li>Ensure contact information is valid</li>
                <li>Review property description for completeness</li>
                <li>Check for duplicate listings</li>
                <li>Verify owner identity and documents</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Property Details Modal */}
      <Modal show={showDetailsModal} onHide={() => setShowDetailsModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Property Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedProperty && (
            <>
              <Row className="mb-4">
                <Col md={6}>
                  <h5>{selectedProperty.title}</h5>
                  <p className="text-muted">ID: {selectedProperty.id}</p>
                </Col>
                <Col md={6} className="text-end">
                  {getStatusBadge(selectedProperty.status)}
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <p><strong>Owner:</strong> {selectedProperty.owner}</p>
                  <p><strong>Location:</strong> {selectedProperty.location}</p>
                  <p><strong>Type:</strong> {selectedProperty.type}</p>
                </Col>
                <Col md={6}>
                  <p><strong>Price:</strong> {selectedProperty.price}</p>
                  <p><strong>Submitted:</strong> {selectedProperty.submitted}</p>
                  <p><strong>Last Updated:</strong> {selectedProperty.submitted}</p>
                </Col>
              </Row>

              <div className="mb-3">
                <h6>Property Description</h6>
                <p className="text-muted">
                  Beautiful property with modern amenities, located in prime area. 
                  Perfect for family living with all necessary facilities nearby.
                </p>
              </div>

              <div className="mb-3">
                <h6>Images</h6>
                <Row>
                  {[1, 2, 3].map((num) => (
                    <Col md={4} key={num} className="mb-2">
                      <img 
                        src={`https://via.placeholder.com/300x200?text=Property+${num}`}
                        alt={`Property ${num}`}
                        className="img-fluid rounded"
                      />
                    </Col>
                  ))}
                </Row>
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDetailsModal(false)}>
            Close
          </Button>
          <Button variant="success" onClick={() => {
            if (selectedProperty) approveProperty(selectedProperty.id);
            setShowDetailsModal(false);
          }}>
            Approve
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Rejection Modal */}
      <Modal show={!!selectedProperty && !showDetailsModal} onHide={() => setSelectedProperty(null)}>
        <Modal.Header closeButton>
          <Modal.Title>Reject Property</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Reason for Rejection *</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Specify why this property is being rejected..."
            />
            <Form.Text className="text-muted">
              This reason will be shared with the property owner.
            </Form.Text>
          </Form.Group>

          <div className="mt-3">
            <h6>Common Reasons:</h6>
            <div className="d-flex flex-wrap gap-2">
              <Button 
                variant="outline-secondary" 
                size="sm"
                onClick={() => setRejectionReason('Incomplete information')}
              >
                Incomplete Info
              </Button>
              <Button 
                variant="outline-secondary" 
                size="sm"
                onClick={() => setRejectionReason('Low quality images')}
              >
                Poor Images
              </Button>
              <Button 
                variant="outline-secondary" 
                size="sm"
                onClick={() => setRejectionReason('Inaccurate pricing')}
              >
                Wrong Pricing
              </Button>
              <Button 
                variant="outline-secondary" 
                size="sm"
                onClick={() => setRejectionReason('Duplicate listing')}
              >
                Duplicate
              </Button>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedProperty(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={() => {
            if (selectedProperty) rejectProperty(selectedProperty.id);
            setSelectedProperty(null);
          }}>
            Reject Property
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default PropertyModerationPage;