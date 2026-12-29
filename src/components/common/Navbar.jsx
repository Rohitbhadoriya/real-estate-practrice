import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaUser, FaHome, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';
import { Button, Container, Nav, Navbar as BootstrapNavbar, NavDropdown } from 'react-bootstrap';

const Navbar = () => {
  const { user, isAuthenticated, logout, hasRole } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <FaHome className="me-2" />
          <span className="fw-bold">RealEstatePro</span>
        </BootstrapNavbar.Brand>

        <Button
          variant="outline-light"
          className="d-lg-none"
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation"
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </Button>

        <BootstrapNavbar.Collapse in={isMobileMenuOpen} className="justify-content-end">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link as={Link} to="/" onClick={() => setIsMobileMenuOpen(false)}>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/properties" onClick={() => setIsMobileMenuOpen(false)}>
              Properties
            </Nav.Link>
            <Nav.Link as={Link} to="/about" onClick={() => setIsMobileMenuOpen(false)}>
              About
            </Nav.Link>
            <Nav.Link as={Link} to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
              Contact
            </Nav.Link>

            {isAuthenticated ? (
              <>
                {/* Buyer Menu */}
                {hasRole('buyer') && (
                  <NavDropdown title="Buyer" id="buyer-dropdown">
                    <NavDropdown.Item as={Link} to="/dashboard">
                      Dashboard
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/favorites">
                      Favorites
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/my-enquiries">
                      My Enquiries
                    </NavDropdown.Item>
                  </NavDropdown>
                )}

                {/* RK Menu */}
                {hasRole('rk') && (
                  <NavDropdown title="Property Owner" id="rk-dropdown">
                    <NavDropdown.Item as={Link} to="/rk-dashboard">
                      Dashboard
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/my-properties">
                      My Properties
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/add-property">
                      Add Property
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/enquiries-received">
                      Enquiries
                    </NavDropdown.Item>
                  </NavDropdown>
                )}

                {/* Admin Menu */}
                {hasRole('admin') && (
                  <NavDropdown title="Admin" id="admin-dropdown">
                    <NavDropdown.Item as={Link} to="/admin">
                      Dashboard
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/admin/users">
                      Users
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/admin/properties">
                      Properties
                    </NavDropdown.Item>
                  </NavDropdown>
                )}

                <NavDropdown
                  title={
                    <span>
                      <FaUser className="me-1" />
                      {user?.name?.split(' ')[0] || 'Profile'}
                    </span>
                  }
                  id="user-dropdown"
                  align="end"
                >
                  <NavDropdown.Item as={Link} to="/profile">
                    Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/change-password">
                    Change Password
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>
                    <FaSignOutAlt className="me-2" />
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to="/register" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="primary" size="sm">
                    Register
                  </Button>
                </Nav.Link>
              </>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;