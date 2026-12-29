import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      toast.success('Message sent successfully! We will contact you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setLoading(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: <FaPhone className="text-primary fs-4" />,
      title: 'Phone',
      details: '+91 9876543210',
      subtext: 'Mon-Fri, 9am-6pm'
    },
    {
      icon: <FaEnvelope className="text-primary fs-4" />,
      title: 'Email',
      details: 'info@realestate.com',
      subtext: 'We reply within 24 hours'
    },
    {
      icon: <FaMapMarkerAlt className="text-primary fs-4" />,
      title: 'Office',
      details: '123 Business Street, Mumbai',
      subtext: 'Maharashtra, India - 400001'
    },
    {
      icon: <FaClock className="text-primary fs-4" />,
      title: 'Working Hours',
      details: '9:00 AM - 6:00 PM',
      subtext: 'Monday to Friday'
    }
  ];

  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col lg={8} className="mx-auto text-center">
          <h1 className="display-5 fw-bold mb-3">Contact Us</h1>
          <p className="lead text-muted">
            Have questions? We're here to help. Get in touch with our team.
          </p>
        </Col>
      </Row>

      {/* Contact Info Cards */}
      <Row className="mb-5">
        {contactInfo.map((info, index) => (
          <Col lg={3} md={6} key={index} className="mb-4">
            <Card className="h-100 border-0 shadow-sm text-center">
              <Card.Body className="p-4">
                <div className="mb-3">{info.icon}</div>
                <h5>{info.title}</h5>
                <p className="fw-bold mb-1">{info.details}</p>
                <small className="text-muted">{info.subtext}</small>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row>
        <Col lg={8} className="mb-5">
          <Card className="shadow">
            <Card.Body className="p-4">
              <h3 className="mb-4">Send us a Message</h3>
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Your Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Subject</Form.Label>
                      <Form.Control
                        type="text"
                        name="subject"
                        placeholder="Subject of your message"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-4">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    name="message"
                    rows={5}
                    placeholder="Type your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button 
                    variant="primary" 
                    type="submit" 
                    disabled={loading}
                    size="lg"
                  >
                    <FaPaperPlane className="me-2" />
                    {loading ? 'Sending...' : 'Send Message'}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="shadow h-100">
            <Card.Body className="p-4">
              <h3 className="mb-4">Our Office</h3>
              
              <div className="mb-4">
                <img 
                  src="https://via.placeholder.com/400x250?text=Office+Location" 
                  alt="Office"
                  className="img-fluid rounded mb-3"
                />
                <p className="text-muted">
                  Visit our office for face-to-face consultation. 
                  Our experts are available to assist you with all 
                  your real estate needs.
                </p>
              </div>

              <div className="mb-4">
                <h5>Quick Support</h5>
                <p className="text-muted">
                  For urgent matters, call our support line:
                  <br />
                  <strong className="text-primary">+91 9876543210</strong>
                </p>
              </div>

              <div>
                <h5>Follow Us</h5>
                <div className="d-flex gap-3">
                  <Button variant="outline-primary" size="sm">
                    Facebook
                  </Button>
                  <Button variant="outline-info" size="sm">
                    Twitter
                  </Button>
                  <Button variant="outline-danger" size="sm">
                    Instagram
                  </Button>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ContactPage;