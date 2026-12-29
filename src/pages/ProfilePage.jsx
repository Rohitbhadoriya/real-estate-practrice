import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Tab, Nav, Alert } from 'react-bootstrap';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCamera, FaSave } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john@example.com',
    phone: '+91 9876543210',
    address: '123 Main Street, Mumbai',
    bio: 'Real estate enthusiast looking for my dream home.',
    profileImage: 'https://via.placeholder.com/150'
  });

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h1 className="fw-bold">My Profile</h1>
          <p className="text-muted">Manage your personal information and preferences</p>
        </Col>
      </Row>

      <Row>
        <Col lg={4} className="mb-4">
          <Card className="shadow-sm">
            <Card.Body className="text-center p-4">
              <div className="position-relative d-inline-block mb-3">
                <img
                  src={profileData.profileImage}
                  alt="Profile"
                  className="rounded-circle"
                  width="150"
                  height="150"
                />
                <Button 
                  variant="primary" 
                  size="sm" 
                  className="position-absolute bottom-0 end-0 rounded-circle"
                >
                  <FaCamera />
                </Button>
              </div>
              <h4>{profileData.name}</h4>
              <p className="text-muted">{profileData.email}</p>
              
              <div className="mt-4">
                <div className="d-flex justify-content-between mb-2">
                  <span>Account Status:</span>
                  <span className="text-success fw-bold">Verified</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Member Since:</span>
                  <span>Jan 2024</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span>User Type:</span>
                  <span className="badge bg-primary">Buyer</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={8}>
          <Card className="shadow-sm">
            <Card.Body>
              <Tab.Container defaultActiveKey="personal">
                <Nav variant="tabs" className="mb-4">
                  <Nav.Item>
                    <Nav.Link eventKey="personal">Personal Info</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="preferences">Preferences</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="security">Security</Nav.Link>
                  </Nav.Item>
                </Nav>

                <Tab.Content>
                  <Tab.Pane eventKey="personal">
                    <Form onSubmit={handleSubmit}>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>
                              <FaUser className="me-2" />
                              Full Name
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="name"
                              value={profileData.name}
                              onChange={handleChange}
                              required
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>
                              <FaEnvelope className="me-2" />
                              Email Address
                            </Form.Label>
                            <Form.Control
                              type="email"
                              value={profileData.email}
                              disabled
                              readOnly
                            />
                            <Form.Text className="text-muted">
                              Contact support to change email
                            </Form.Text>
                          </Form.Group>
                        </Col>
                      </Row>

                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>
                              <FaPhone className="me-2" />
                              Phone Number
                            </Form.Label>
                            <Form.Control
                              type="tel"
                              name="phone"
                              value={profileData.phone}
                              onChange={handleChange}
                              required
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>
                              <FaMapMarkerAlt className="me-2" />
                              Address
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="address"
                              value={profileData.address}
                              onChange={handleChange}
                              required
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Form.Group className="mb-4">
                        <Form.Label>Bio</Form.Label>
                        <Form.Control
                          as="textarea"
                          name="bio"
                          rows={3}
                          value={profileData.bio}
                          onChange={handleChange}
                        />
                      </Form.Group>

                      <div className="d-flex justify-content-end">
                        <Button 
                          variant="primary" 
                          type="submit"
                          disabled={loading}
                        >
                          <FaSave className="me-2" />
                          {loading ? 'Saving...' : 'Save Changes'}
                        </Button>
                      </div>
                    </Form>
                  </Tab.Pane>

                  <Tab.Pane eventKey="preferences">
                    <h5>Notification Preferences</h5>
                    <Form>
                      {[
                        'Email notifications for new properties',
                        'SMS alerts for price drops',
                        'Weekly property recommendations',
                        'Promotional offers',
                        'Account security alerts'
                      ].map((pref, index) => (
                        <Form.Check
                          key={index}
                          type="checkbox"
                          label={pref}
                          defaultChecked={true}
                          className="mb-2"
                        />
                      ))}
                      <Button variant="primary" className="mt-3">
                        Update Preferences
                      </Button>
                    </Form>
                  </Tab.Pane>

                  <Tab.Pane eventKey="security">
                    <Alert variant="info">
                      <strong>Security Settings</strong>
                      <p className="mb-0 mt-2">
                        Manage your account security and privacy settings.
                      </p>
                    </Alert>
                    
                    <div className="d-grid gap-2">
                      <Button variant="outline-primary" href="/change-password">
                        Change Password
                      </Button>
                      <Button variant="outline-secondary">
                        Two-Factor Authentication
                      </Button>
                      <Button variant="outline-danger">
                        Delete Account
                      </Button>
                    </div>
                  </Tab.Pane>
                </Tab.Content>
              </Tab.Container>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ProfilePage;