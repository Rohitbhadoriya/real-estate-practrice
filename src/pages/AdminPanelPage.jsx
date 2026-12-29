import React from 'react';
import { Container, Row, Col, Card, Button, Table } from 'react-bootstrap';
import { FaUsers, FaHome, FaChartLine, FaShieldAlt, FaCog, FaBell } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const AdminPanelPage = () => {
  const adminStats = [
    { icon: <FaUsers />, label: 'Total Users', value: '1,245', color: 'primary' },
    { icon: <FaHome />, label: 'Total Properties', value: '5,678', color: 'success' },
    { icon: <FaChartLine />, label: 'Active Listings', value: '3,456', color: 'info' },
    { icon: <FaShieldAlt />, label: 'Pending Approvals', value: '23', color: 'warning' }
  ];

  const recentActivities = [
    { id: 1, user: 'John Doe', action: 'New Property Listed', time: '10 min ago' },
    { id: 2, user: 'Jane Smith', action: 'Account Verified', time: '30 min ago' },
    { id: 3, user: 'Admin', action: 'System Update', time: '1 hour ago' },
    { id: 4, user: 'Robert Johnson', action: 'Reported Property', time: '2 hours ago' }
  ];

  const quickLinks = [
    { title: 'User Management', icon: <FaUsers />, link: '/admin/users', color: 'primary' },
    { title: 'Property Moderation', icon: <FaHome />, link: '/admin/properties', color: 'success' },
    { title: 'Site Analytics', icon: <FaChartLine />, link: '/admin/analytics', color: 'info' },
    { title: 'System Settings', icon: <FaCog />, link: '/admin/settings', color: 'secondary' }
  ];

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1 className="fw-bold">Admin Panel</h1>
          <p className="text-muted">System administration dashboard</p>
        </Col>
      </Row>

      {/* Stats Cards */}
      <Row className="mb-4">
        {adminStats.map((stat, index) => (
          <Col lg={3} md={6} key={index} className="mb-3">
            <Card className={`border-0 shadow-sm text-white bg-${stat.color}`}>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center">
                  <div className="fs-1">{stat.icon}</div>
                  <div className="text-end">
                    <h2 className="fw-bold mb-0">{stat.value}</h2>
                    <small>{stat.label}</small>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row>
        {/* Left Column */}
        <Col lg={8} className="mb-4">
          {/* Quick Links */}
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <h5 className="mb-3">Quick Access</h5>
              <Row>
                {quickLinks.map((link, index) => (
                  <Col md={6} key={index} className="mb-3">
                    <Card 
                      as={Link} 
                      to={link.link}
                      className={`text-decoration-none text-dark border h-100 hover-lift`}
                      style={{ transition: 'transform 0.2s' }}
                    >
                      <Card.Body className="d-flex align-items-center">
                        <div className={`text-${link.color} me-3`}>
                          <div className="fs-2">{link.icon}</div>
                        </div>
                        <div>
                          <h6 className="mb-0">{link.title}</h6>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>

          {/* Recent Activities */}
          <Card className="shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Recent Activities</h5>
                <Button variant="link" size="sm">
                  View All
                </Button>
              </div>
              <div className="table-responsive">
                <Table hover className="mb-0">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Action</th>
                      <th>Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentActivities.map((activity) => (
                      <tr key={activity.id}>
                        <td>
                          <div className="d-flex align-items-center">
                            <FaUsers className="me-2 text-muted" />
                            {activity.user}
                          </div>
                        </td>
                        <td>{activity.action}</td>
                        <td>{activity.time}</td>
                        <td>
                          <span className="badge bg-success">Completed</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Right Column */}
        <Col lg={4}>
          {/* System Alerts */}
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <div className="d-flex align-items-center mb-3">
                <FaBell className="text-warning me-2" />
                <h5 className="mb-0">System Alerts</h5>
              </div>
              <div className="border-start border-warning ps-3">
                <h6 className="text-warning">System Maintenance</h6>
                <p className="small text-muted mb-2">
                  Scheduled maintenance on Sunday, 2:00 AM - 4:00 AM
                </p>
                <small className="text-muted">Next: Jan 28, 2024</small>
              </div>
            </Card.Body>
          </Card>

          {/* Admin Actions */}
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <h5 className="mb-3">Admin Actions</h5>
              <div className="d-grid gap-2">
                <Button variant="outline-primary">
                  Backup Database
                </Button>
                <Button variant="outline-success">
                  Send Notifications
                </Button>
                <Button variant="outline-warning">
                  Clear Cache
                </Button>
                <Button variant="outline-danger">
                  System Logs
                </Button>
              </div>
            </Card.Body>
          </Card>

          {/* System Info */}
          <Card className="shadow-sm">
            <Card.Body>
              <h5 className="mb-3">System Information</h5>
              <ul className="list-unstyled mb-0">
                <li className="mb-2 d-flex justify-content-between">
                  <span className="text-muted">Version:</span>
                  <span className="fw-bold">v2.1.0</span>
                </li>
                <li className="mb-2 d-flex justify-content-between">
                  <span className="text-muted">Last Backup:</span>
                  <span>Yesterday, 2:00 AM</span>
                </li>
                <li className="mb-2 d-flex justify-content-between">
                  <span className="text-muted">Storage Used:</span>
                  <span>45.2 GB / 100 GB</span>
                </li>
                <li className="mb-2 d-flex justify-content-between">
                  <span className="text-muted">Active Sessions:</span>
                  <span>128</span>
                </li>
                <li className="d-flex justify-content-between">
                  <span className="text-muted">System Status:</span>
                  <span className="badge bg-success">Normal</span>
                </li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminPanelPage;