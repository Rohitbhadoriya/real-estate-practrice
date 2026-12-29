import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { FaLock, FaHome, FaSignInAlt, FaUserShield } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

const UnauthorizedPage = () => {
  const navigate = useNavigate();

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={8}>
          <Card className="border-0 shadow-sm text-center">
            <Card.Body className="p-5">
              <div className="mb-4">
                <div className="bg-danger rounded-circle d-inline-flex p-4 mb-4">
                  <FaLock className="text-white fs-1" />
                </div>
                <h1 className="display-5 fw-bold mb-3">Access Denied</h1>
                <h3 className="text-muted mb-4">Unauthorized Access</h3>
                <p className="lead text-muted mb-4">
                  You don't have permission to access this page. This area requires special privileges.
                </p>
              </div>

              <Row className="mb-5">
                <Col md={4} className="mb-4">
                  <Card className="border h-100">
                    <Card.Body>
                      <div className="text-primary mb-3">
                        <FaHome className="fs-2" />
                      </div>
                      <h5>Return Home</h5>
                      <p className="text-muted small">
                        Go back to the homepage and continue browsing
                      </p>
                      <Button 
                        variant="outline-primary" 
                        as={Link} 
                        to="/"
                        className="w-100"
                      >
                        Homepage
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
                
                <Col md={4} className="mb-4">
                  <Card className="border h-100">
                    <Card.Body>
                      <div className="text-success mb-3">
                        <FaSignInAlt className="fs-2" />
                      </div>
                      <h5>Login</h5>
                      <p className="text-muted small">
                        Sign in with different credentials if you have access
                      </p>
                      <Button 
                        variant="outline-success" 
                        as={Link} 
                        to="/login"
                        className="w-100"
                      >
                        Login Page
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
                
                <Col md={4} className="mb-4">
                  <Card className="border h-100">
                    <Card.Body>
                      <div className="text-warning mb-3">
                        <FaUserShield className="fs-2" />
                      </div>
                      <h5>Contact Admin</h5>
                      <p className="text-muted small">
                        Request access if you need to view this page
                      </p>
                      <Button 
                        variant="outline-warning" 
                        as={Link} 
                        to="/contact"
                        className="w-100"
                      >
                        Request Access
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              <div className="border-top pt-4">
                <h5 className="mb-3">What to do next?</h5>
                <ul className="list-unstyled text-start mb-4">
                  <li className="mb-2">
                    <strong>If you're a buyer:</strong> You might be trying to access seller/admin pages. 
                    Switch to buyer dashboard.
                  </li>
                  <li className="mb-2">
                    <strong>If you're an RK/Agent:</strong> Make sure you're logged in with RK account.
                  </li>
                  <li className="mb-2">
                    <strong>If you're an admin:</strong> Check your permissions or contact super admin.
                  </li>
                  <li>
                    <strong>General users:</strong> Some pages are restricted to protect user data.
                  </li>
                </ul>
                
                <div className="d-flex flex-wrap justify-content-center gap-3">
                  <Button variant="outline-secondary" onClick={() => navigate(-1)}>
                    Go Back
                  </Button>
                  <Button variant="primary" as={Link} to="/dashboard">
                    Go to Dashboard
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

export default UnauthorizedPage;