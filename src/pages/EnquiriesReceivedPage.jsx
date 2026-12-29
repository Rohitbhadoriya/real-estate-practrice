import React, { useState } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button, Form, Modal } from 'react-bootstrap';
import { FaReply, FaEye, FaCheck, FaTimes, FaCalendar, FaUser } from 'react-icons/fa';
import toast from 'react-hot-toast';

const EnquiriesReceivedPage = () => {
  const [enquiries, setEnquiries] = useState([
    { 
      id: 1, 
      property: '3 BHK Luxury Apartment', 
      propertyId: 101,
      buyer: 'Alice Johnson',
      date: '2024-01-22',
      status: 'new',
      message: 'Interested in viewing the property. Available this weekend?',
      email: 'alice@example.com',
      phone: '+91 9876543210'
    },
    { 
      id: 2, 
      property: '2 BHK Flat in Pune', 
      propertyId: 102,
      buyer: 'Bob Smith',
      date: '2024-01-21',
      status: 'responded',
      message: 'Please share more details about parking facilities.',
      email: 'bob@example.com',
      phone: '+91 9876543211'
    },
    { 
      id: 3, 
      property: 'Villa in Goa', 
      propertyId: 103,
      buyer: 'Carol Williams',
      date: '2024-01-20',
      status: 'scheduled',
      message: 'Can we negotiate the price? What is the best offer?',
      email: 'carol@example.com',
      phone: '+91 9876543212'
    }
  ]);

  const [showReplyModal, setShowReplyModal] = useState(false);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [replyMessage, setReplyMessage] = useState('');

  const getStatusBadge = (status) => {
    switch (status) {
      case 'new': return <Badge bg="primary">New</Badge>;
      case 'responded': return <Badge bg="success">Responded</Badge>;
      case 'scheduled': return <Badge bg="info">Scheduled</Badge>;
      case 'rejected': return <Badge bg="danger">Rejected</Badge>;
      default: return <Badge bg="secondary">Unknown</Badge>;
    }
  };

  const handleReply = (enquiry) => {
    setSelectedEnquiry(enquiry);
    setReplyMessage(`Hi ${enquiry.buyer},\n\nThank you for your enquiry...`);
    setShowReplyModal(true);
  };

  const sendReply = () => {
    if (!replyMessage.trim()) {
      toast.error('Please enter a reply message');
      return;
    }

    // Update enquiry status
    setEnquiries(enquiries.map(e => 
      e.id === selectedEnquiry.id ? { ...e, status: 'responded' } : e
    ));

    toast.success('Reply sent successfully');
    setShowReplyModal(false);
    setReplyMessage('');
  };

  const markAsScheduled = (id) => {
    setEnquiries(enquiries.map(e => 
      e.id === id ? { ...e, status: 'scheduled' } : e
    ));
    toast.success('Marked as scheduled');
  };

  const rejectEnquiry = (id) => {
    if (window.confirm('Reject this enquiry?')) {
      setEnquiries(enquiries.map(e => 
        e.id === id ? { ...e, status: 'rejected' } : e
      ));
      toast.info('Enquiry rejected');
    }
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1 className="fw-bold">Enquiries Received</h1>
          <p className="text-muted">Manage enquiries for your properties</p>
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
              <h2 className="fw-bold text-primary">{enquiries.filter(e => e.status === 'new').length}</h2>
              <p className="text-muted mb-0">New</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="border-0 shadow-sm">
            <Card.Body className="text-center">
              <h2 className="fw-bold text-success">{enquiries.filter(e => e.status === 'responded').length}</h2>
              <p className="text-muted mb-0">Responded</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="border-0 shadow-sm">
            <Card.Body className="text-center">
              <h2 className="fw-bold text-info">{enquiries.filter(e => e.status === 'scheduled').length}</h2>
              <p className="text-muted mb-0">Scheduled</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm mb-4">
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover className="mb-0">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Buyer</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Contact</th>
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
                    <td>
                      <div className="d-flex align-items-center">
                        <FaUser className="me-2 text-muted" />
                        {enquiry.buyer}
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <FaCalendar className="me-2 text-muted" />
                        {enquiry.date}
                      </div>
                    </td>
                    <td>{getStatusBadge(enquiry.status)}</td>
                    <td>
                      <div>
                        <div className="small">{enquiry.email}</div>
                        <div className="small">{enquiry.phone}</div>
                      </div>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button 
                          variant="outline-primary" 
                          size="sm"
                          onClick={() => handleReply(enquiry)}
                          disabled={enquiry.status === 'responded'}
                        >
                          <FaReply />
                        </Button>
                        <Button 
                          variant="outline-success" 
                          size="sm"
                          onClick={() => markAsScheduled(enquiry.id)}
                          disabled={enquiry.status === 'scheduled'}
                        >
                          <FaCheck />
                        </Button>
                        <Button 
                          variant="outline-danger" 
                          size="sm"
                          onClick={() => rejectEnquiry(enquiry.id)}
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

      <Row>
        <Col>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <h5 className="mb-3">Best Practices</h5>
              <ul className="mb-0">
                <li>Respond to enquiries within 24 hours</li>
                <li>Be professional and courteous in replies</li>
                <li>Follow up with interested buyers</li>
                <li>Keep track of scheduled viewings</li>
                <li>Update enquiry status regularly</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Reply Modal */}
      <Modal show={showReplyModal} onHide={() => setShowReplyModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Reply to Enquiry</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedEnquiry && (
            <>
              <div className="mb-4">
                <h6>From: {selectedEnquiry.buyer}</h6>
                <p className="text-muted mb-2">Property: {selectedEnquiry.property}</p>
                <p className="mb-0">
                  <strong>Original Message:</strong> {selectedEnquiry.message}
                </p>
              </div>

              <Form.Group className="mb-3">
                <Form.Label>Your Reply</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={6}
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                />
              </Form.Group>

              <div className="border-top pt-3">
                <h6>Quick Responses</h6>
                <div className="d-flex flex-wrap gap-2">
                  <Button 
                    variant="outline-secondary" 
                    size="sm"
                    onClick={() => setReplyMessage(`Hi ${selectedEnquiry.buyer},\n\nThank you for your enquiry about "${selectedEnquiry.property}". I would be happy to schedule a viewing. Please let me know your availability.\n\nBest regards,`)}
                  >
                    Schedule Viewing
                  </Button>
                  <Button 
                    variant="outline-secondary" 
                    size="sm"
                    onClick={() => setReplyMessage(`Hi ${selectedEnquiry.buyer},\n\nThank you for your interest in "${selectedEnquiry.property}". Here are the additional details you requested...`)}
                  >
                    Provide Details
                  </Button>
                  <Button 
                    variant="outline-secondary" 
                    size="sm"
                    onClick={() => setReplyMessage(`Hi ${selectedEnquiry.buyer},\n\nThank you for your enquiry. The price for "${selectedEnquiry.property}" is negotiable. Please visit for discussion.\n\nBest regards,`)}
                  >
                    Price Negotiation
                  </Button>
                </div>
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowReplyModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={sendReply}>
            Send Reply
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default EnquiriesReceivedPage;