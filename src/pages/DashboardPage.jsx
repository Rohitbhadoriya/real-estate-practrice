import React from 'react';
import { Container, Row, Col, Card, Button, Badge, ProgressBar } from 'react-bootstrap';
import { FaHome, FaHeart, FaEnvelope, FaChartLine, FaBell, FaSearch } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const stats = [
    { icon: <FaHome />, label: 'Properties Viewed', value: '24', color: 'primary' },
    { icon: <FaHeart />, label: 'Favorites', value: '8', color: 'danger' },
    { icon: <FaEnvelope />, label: 'Enquiries Sent', value: '12', color: 'success' },
    { icon: <FaChartLine />, label: 'Profile Completeness', value: '75%', color: 'info' }
  ];

  const recentProperties = [
    { id: 1, title: '3 BHK Apartment in Mumbai', price: '₹75,00,000', status: 'For Sale', viewed: '2 days ago' },
    { id: 2, title: '2 BHK Flat in Pune', price: '₹45,00,000', status: 'For Rent', viewed: '5 days ago' },
    { id: 3, title: 'Villa in Goa', price: '₹1,20,00,000', status: 'For Sale', viewed: '1 week ago' }
  ];

  const recommendations = [
    { id: 1, title: 'Luxury Apartment', location: 'Bangalore', price: '₹85L', type: 'Apartment' },
    { id: 2, title: 'Studio Flat', location: 'Delhi', price: '₹35L', type: 'Studio' },
    { id: 3, title: 'Farm House', location: 'Chennai', price: '₹2.5Cr', type: 'Villa' }
  ];

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1 className="fw-bold">Dashboard</h1>
          <p className="text-muted">Welcome back! Here's your real estate overview</p>
        </Col>
      </Row>

      {/* Stats Cards */}
      <Row className="mb-4">
        {stats.map((stat, index) => (
          <Col lg={3} md={6} key={index} className="mb-3">
            <Card className="border-0 shadow-sm h-100">
              <Card.Body className="text-center p-4">
                <div className={`text-${stat.color} mb-3`}>
                  <div className="fs-1">{stat.icon}</div>
                </div>
                <h2 className="fw-bold">{stat.value}</h2>
                <p className="text-muted mb-0">{stat.label}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row>
        {/* Left Column */}
        <Col lg={8} className="mb-4">
          {/* Quick Actions */}
          <Card className="mb-4 shadow-sm">
            <Card.Body>
              <h5 className="mb-3">Quick Actions</h5>
              <Row className="g-2">
                <Col md={3} sm={6}>
                  <Button variant="outline-primary" className="w-100" as={Link} to="/properties">
                    <FaSearch className="me-2" />
                    Search Properties
                  </Button>
                </Col>
                <Col md={3} sm={6}>
                  <Button variant="outline-success" className="w-100" as={Link} to="/favorites">
                    <FaHeart className="me-2" />
                    View Favorites
                  </Button>
                </Col>
                <Col md={3} sm={6}>
                  <Button variant="outline-info" className="w-100" as={Link} to="/my-enquiries">
                    <FaEnvelope className="me-2" />
                    My Enquiries
                  </Button>
                </Col>
                <Col md={3} sm={6}>
                  <Button variant="outline-warning" className="w-100" as={Link} to="/profile">
                    <FaBell className="me-2" />
                    Update Profile
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Recently Viewed Properties */}
          <Card className="shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Recently Viewed Properties</h5>
                <Button variant="link" as={Link} to="/properties">View All</Button>
              </div>
              {recentProperties.map((property) => (
                <div key={property.id} className="border-bottom py-3">
                  <Row className="align-items-center">
                    <Col md={6}>
                      <h6 className="mb-1">{property.title}</h6>
                      <small className="text-muted">Viewed {property.viewed}</small>
                    </Col>
                    <Col md={4}>
                      <Badge bg="light" text="dark" className="me-2">{property.status}</Badge>
                      <span className="fw-bold">{property.price}</span>
                    </Col>
                    <Col md={2} className="text-end">
                      <Button size="sm" variant="outline-primary">View</Button>
                    </Col>
                  </Row>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>

        {/* Right Column */}
        <Col lg={4}>
          {/* Recommendations */}
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <h5 className="mb-3">Recommended For You</h5>
              {recommendations.map((property) => (
                <div key={property.id} className="border-bottom py-3">
                  <h6 className="mb-1">{property.title}</h6>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted">{property.location}</span>
                    <span className="fw-bold">{property.price}</span>
                  </div>
                  <small className="text-muted">{property.type}</small>
                </div>
              ))}
              <Button variant="outline-primary" className="w-100 mt-3">See More</Button>
            </Card.Body>
          </Card>

          {/* Profile Completeness */}
          <Card className="shadow-sm">
            <Card.Body>
              <h5 className="mb-3">Profile Completeness</h5>
              <ProgressBar now={75} label="75%" className="mb-3" />
              <small className="text-muted d-block mb-2">Complete your profile to get better recommendations</small>
              <ul className="list-unstyled">
                <li className="mb-1">
                  <input type="checkbox" checked className="me-2" />
                  <span>Basic Information</span>
                </li>
                <li className="mb-1">
                  <input type="checkbox" checked className="me-2" />
                  <span>Contact Details</span>
                </li>
                <li className="mb-1">
                  <input type="checkbox" className="me-2" />
                  <span>Preferences</span>
                </li>
                <li className="mb-1">
                  <input type="checkbox" className="me-2" />
                  <span>Verification</span>
                </li>
              </ul>
              <Button variant="primary" className="w-100" as={Link} to="/profile">
                Complete Profile
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardPage;