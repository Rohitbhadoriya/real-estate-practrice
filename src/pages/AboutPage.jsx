import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaHome, FaUsers, FaAward, FaShieldAlt } from 'react-icons/fa';

const AboutPage = () => {
  const features = [
    {
      icon: <FaHome className="fs-1" />,
      title: 'Premium Properties',
      description: 'Curated selection of the finest properties across India'
    },
    {
      icon: <FaUsers className="fs-1" />,
      title: 'Expert Agents',
      description: 'Network of verified and experienced real estate professionals'
    },
    {
      icon: <FaAward className="fs-1" />,
      title: 'Award Winning',
      description: 'Recognized as the best real estate platform 2023'
    },
    {
      icon: <FaShieldAlt className="fs-1" />,
      title: 'Secure Transactions',
      description: '100% safe and transparent property dealings'
    }
  ];

  return (
    <Container className="py-5">
      {/* Hero Section */}
      <Row className="mb-5">
        <Col lg={8} className="mx-auto text-center">
          <h1 className="display-4 fw-bold mb-4">About Us</h1>
          <p className="lead text-muted">
            We are India's most trusted real estate platform, connecting buyers, sellers, 
            and real estate professionals across the country.
          </p>
        </Col>
      </Row>

      {/* Stats */}
      <Row className="mb-5 text-center">
        <Col md={3} sm={6} className="mb-4">
          <div className="p-4 bg-light rounded">
            <h2 className="text-primary fw-bold">50,000+</h2>
            <p className="mb-0">Properties Listed</p>
          </div>
        </Col>
        <Col md={3} sm={6} className="mb-4">
          <div className="p-4 bg-light rounded">
            <h2 className="text-primary fw-bold">25,000+</h2>
            <p className="mb-0">Happy Customers</p>
          </div>
        </Col>
        <Col md={3} sm={6} className="mb-4">
          <div className="p-4 bg-light rounded">
            <h2 className="text-primary fw-bold">100+</h2>
            <p className="mb-0">Cities</p>
          </div>
        </Col>
        <Col md={3} sm={6} className="mb-4">
          <div className="p-4 bg-light rounded">
            <h2 className="text-primary fw-bold">10+</h2>
            <p className="mb-0">Years Experience</p>
          </div>
        </Col>
      </Row>

      {/* Features */}
      <Row className="mb-5">
        {features.map((feature, index) => (
          <Col lg={3} md={6} key={index} className="mb-4">
            <Card className="h-100 border-0 shadow-sm text-center">
              <Card.Body className="p-4">
                <div className="text-primary mb-3">{feature.icon}</div>
                <h5>{feature.title}</h5>
                <p className="text-muted">{feature.description}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Our Story */}
      <Row className="align-items-center mb-5">
        <Col lg={6} className="mb-4">
          <h2 className="fw-bold mb-4">Our Story</h2>
          <p className="text-muted">
            Founded in 2015, we started with a simple mission: to make real estate 
            transactions transparent, efficient, and trustworthy. Today, we're proud 
            to be India's fastest-growing real estate platform.
          </p>
          <p className="text-muted">
            Our team of real estate experts, technologists, and customer service 
            professionals work together to provide you with the best property 
            buying, selling, and renting experience.
          </p>
        </Col>
        <Col lg={6}>
          <img 
            src="https://via.placeholder.com/600x400?text=Our+Team" 
            alt="Our Team"
            className="img-fluid rounded"
          />
        </Col>
      </Row>

      {/* Mission & Vision */}
      <Row className="mb-5">
        <Col md={6} className="mb-4">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="p-4">
              <h4 className="fw-bold mb-3">Our Mission</h4>
              <p className="text-muted">
                To democratize real estate access in India through technology, 
                making property transactions simple, transparent, and accessible to everyone.
              </p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} className="mb-4">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="p-4">
              <h4 className="fw-bold mb-3">Our Vision</h4>
              <p className="text-muted">
                To become India's most trusted real estate ecosystem, empowering 
                millions to find their dream homes and make sound property investments.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AboutPage;