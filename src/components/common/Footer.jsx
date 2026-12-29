import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin, 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope 
} from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white mt-auto">
      <Container className="py-5">
        <Row>
          <Col lg={4} md={6} className="mb-4">
            <h5 className="text-uppercase mb-4">RealEstatePro</h5>
            <p className="text-muted">
              Your trusted partner in finding the perfect property. 
              We connect buyers, sellers, and renters with their dream properties.
            </p>
            <div className="d-flex gap-3 mt-4">
              <a href="#" className="text-white"><FaFacebook size={20} /></a>
              <a href="#" className="text-white"><FaTwitter size={20} /></a>
              <a href="#" className="text-white"><FaInstagram size={20} /></a>
              <a href="#" className="text-white"><FaLinkedin size={20} /></a>
            </div>
          </Col>

          <Col lg={2} md={6} className="mb-4">
            <h5 className="text-uppercase mb-4">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-muted text-decoration-none">Home</Link>
              </li>
              <li className="mb-2">
                <Link to="/properties" className="text-muted text-decoration-none">Properties</Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-muted text-decoration-none">About Us</Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-muted text-decoration-none">Contact</Link>
              </li>
            </ul>
          </Col>

          <Col lg={2} md={6} className="mb-4">
            <h5 className="text-uppercase mb-4">For Users</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/login" className="text-muted text-decoration-none">Login</Link>
              </li>
              <li className="mb-2">
                <Link to="/register" className="text-muted text-decoration-none">Register</Link>
              </li>
              <li className="mb-2">
                <Link to="/dashboard" className="text-muted text-decoration-none">Dashboard</Link>
              </li>
              <li className="mb-2">
                <Link to="/profile" className="text-muted text-decoration-none">Profile</Link>
              </li>
            </ul>
          </Col>

          <Col lg={4} md={6} className="mb-4">
            <h5 className="text-uppercase mb-4">Contact Us</h5>
            <ul className="list-unstyled">
              <li className="mb-3 d-flex align-items-center">
                <FaMapMarkerAlt className="me-3" />
                <span className="text-muted">123 Property Street, City, Country</span>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <FaPhone className="me-3" />
                <span className="text-muted">+1 (555) 123-4567</span>
              </li>
              <li className="d-flex align-items-center">
                <FaEnvelope className="me-3" />
                <span className="text-muted">info@realestatepro.com</span>
              </li>
            </ul>
          </Col>
        </Row>

        <hr className="my-4" />

        <Row>
          <Col md={6} className="text-center text-md-start">
            <p className="text-muted mb-0">
              &copy; {currentYear} RealEstatePro. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <p className="text-muted mb-0">
              <Link to="/privacy" className="text-muted text-decoration-none me-3">Privacy Policy</Link>
              <Link to="/terms" className="text-muted text-decoration-none">Terms of Service</Link>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;