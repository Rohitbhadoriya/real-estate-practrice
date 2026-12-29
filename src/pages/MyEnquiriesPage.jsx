import React, { useState } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button, Modal } from 'react-bootstrap';
import { FaEye, FaTrash, FaCalendar, FaPhone, FaEnvelope } from 'react-icons/fa';
import toast from 'react-hot-toast';

const MyEnquiriesPage = () => {
  const [enquiries, setEnquiries] = useState([
    { 
      id: 1, 
      property: '3 BHK Luxury Apartment', 
      propertyId: 101,
      owner: 'John Doe',
      date: '2024-01-20',
      status: 'pending',
      message: 'Interested in viewing the property this weekend.',
      response: ''
    },
    { 
      id: 2, 
      property: '2 BHK Flat in Pune', 
      propertyId: 102,
      owner: 'Jane Smith',
      date: '2024-01-18',
      status: 'replied',
      message: 'Please share more details about maintenance charges.',
      response: 'Maintenance is ₹2000/month including all amenities.'
    },
    { 
      id: 3, 
      property: 'Villa in Goa', 
      propertyId: 103,
      owner: 'Robert Johnson',
      date: '2024-01-15',
      status: 'viewed',
      message: 'Can we negotiate on the price?',
      response: 'Price is negotiable. Please visit for discussion.'
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending': return <Badge bg="warning">Pending</Badge>;
      case 'replied': return <Badge bg="success">Replied</Badge>;
      case 'viewed': return <Badge bg="info">Viewed</Badge>;
      case 'rejected': return <Badge bg="danger">Rejected</Badge>;
      default: return <Badge bg="secondary">Unknown</Badge>;
    }
  };

  const viewDetails = (enquiry) => {
    setSelectedEnquiry(enquiry);
    setShowModal(true);
  };

  const deleteEnquiry = (id) => {
    if (window.confirm('Delete this enquiry?')) {
      setEnquiries(enquiries.filter(e => e.id !== id));
      toast.success('Enquiry deleted');
    }
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1 className="fw-bold">My Enquiries</h1>
          <p className="text-muted">Track all your property enquiries</p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={3} sm={6} className="mb-3">
          <Card className="border-0 shadow-sm">
            <Card.Body className="text-center">
              <h2 className="fw-bold text-primary">{enquiries.length}</h2>
              <p className="text-muted mb-0">Total Enquiries</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="border-0 shadow-sm">
            <Card.Body className="text-center">
              <h2 className="fw-bold text-warning">{enquiries.filter(e => e.status === 'pending').length}</h2>
              <p className="text-muted mb-0">Pending</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="border-0 shadow-sm">
            <Card.Body className="text-center">
              <h2 className="fw-bold text-success">{enquiries.filter(e => e.status === 'replied').length}</h2>
              <p className="text-muted mb-0">Replied</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="border-0 shadow-sm">
            <Card.Body className="text-center">
              <h2 className="fw-bold text-info">{enquiries.filter(e => e.status === 'viewed').length}</h2>
              <p className="text-muted mb-0">Viewed</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover className="mb-0">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Owner</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.map((enquiry) => (
                  <tr key={enquiry.id}>
                    <td>
                      <div>
                        <strong>{enquiry.property}</strong>
                        <small className="d-block text-muted">ID: {enquiry.propertyId}</small>
                      </div>
                    </td>
                    <td>{enquiry.owner}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        <FaCalendar className="me-2 text-muted" />
                        {enquiry.date}
                      </div>
                    </td>
                    <td>{getStatusBadge(enquiry.status)}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button 
                          variant="outline-primary" 
                          size="sm"
                          onClick={() => viewDetails(enquiry)}
                        >
                          <FaEye />
                        </Button>
                        <Button 
                          variant="outline-danger" 
                          size="sm"
                          onClick={() => deleteEnquiry(enquiry.id)}
                        >
                          <FaTrash />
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

      <Row className="mt-4">
        <Col>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <h5 className="mb-3">Tips for Better Responses</h5>
              <ul className="mb-0">
                <li>Be specific about your requirements</li>
                <li>Include your contact information</li>
                <li>Ask relevant questions about the property</li>
                <li>Follow up if you don't hear back in 48 hours</li>
                <li>Be polite and professional in your messages</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Modal for enquiry details */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Enquiry Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedEnquiry && (
            <>
              <div className="mb-4">
                <h5>Property: {selectedEnquiry.property}</h5>
                <p className="text-muted">Property ID: {selectedEnquiry.propertyId}</p>
              </div>

              <Row className="mb-4">
                <Col md={6}>
                  <Card className="border">
                    <Card.Body>
                      <h6>Your Message</h6>
                      <p className="mb-0">{selectedEnquiry.message}</p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={6}>
                  <Card className="border">
                    <Card.Body>
                      <h6>Owner's Response</h6>
                      {selectedEnquiry.response ? (
                        <p className="mb-0">{selectedEnquiry.response}</p>
                      ) : (
                        <p className="text-muted mb-0">Awaiting response from owner</p>
                      )}
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              <div className="border-top pt-3">
                <h6>Contact Information</h6>
                <div className="d-flex gap-3">
                  <div className="d-flex align-items-center">
                    <FaEnvelope className="me-2 text-muted" />
                    <span>{selectedEnquiry.owner.toLowerCase().replace(' ', '')}@example.com</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <FaPhone className="me-2 text-muted" />
                    <span>+91 98765XXXXX</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          <Button variant="primary">
            Send Follow-up
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default MyEnquiriesPage;