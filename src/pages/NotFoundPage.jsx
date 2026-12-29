import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaHome, FaSearch, FaExclamationTriangle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={6} className="text-center">
          <div className="mb-4">
            <div className="display-1 text-muted mb-3">
              <FaExclamationTriangle className="text-warning" />
            </div>
            <h1 className="display-4 fw-bold mb-3">404</h1>
            <h2 className="mb-4">Page Not Found</h2>
            <p className="lead text-muted mb-4">
              Oops! The page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          <div className="mb-5">
            <p className="text-muted">
              You might have typed the wrong address or the page has been moved to another URL.
            </p>
          </div>

          <div className="d-flex flex-column flex-md-row justify-content-center gap-3 mb-5">
            <Button 
              variant="primary" 
              size="lg" 
              as={Link} 
              to="/"
              className="d-flex align-items-center justify-content-center"
            >
              <FaHome className="me-2" />
              Go to Homepage
            </Button>
            
            <Button 
              variant="outline-primary" 
              size="lg" 
              as={Link} 
              to="/properties"
              className="d-flex align-items-center justify-content-center"
            >
              <FaSearch className="me-2" />
              Browse Properties
            </Button>
          </div>

          <div className="mt-5">
            <h5 className="mb-3">Popular Pages</h5>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Button variant="outline-secondary" as={Link} to="/properties">
                Properties
              </Button>
              <Button variant="outline-secondary" as={Link} to="/about">
                About Us
              </Button>
              <Button variant="outline-secondary" as={Link} to="/contact">
                Contact
              </Button>
              <Button variant="outline-secondary" as={Link} to="/login">
                Login
              </Button>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-muted small">
              If you believe this is an error, please{' '}
              <Link to="/contact" className="text-decoration-none">
                contact our support team
              </Link>
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default NotFoundPage;