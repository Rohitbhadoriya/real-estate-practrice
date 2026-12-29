import React from 'react';
import { Container, Row, Col, Card, Button, ProgressBar, Table } from 'react-bootstrap';
import { FaHome, FaEnvelope, FaEye, FaRupeeSign, FaChartLine, FaPlus } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const RKDashboardPage = () => {
  const stats = [
    { icon: <FaHome />, label: 'Total Properties', value: '12', change: '+2', color: 'primary' },
    { icon: <FaEnvelope />, label: 'Total Enquiries', value: '48', change: '+5', color: 'success' },
    { icon: <FaEye />, label: 'Total Views', value: '1,245', change: '+120', color: 'info' },
    { icon: <FaRupeeSign />, label: 'Total Value', value: '₹8.5Cr', change: '+₹75L', color: 'warning' }
  ];

  const recentEnquiries = [
    { id: 1, property: '3 BHK Apartment', buyer: 'John Doe', date: 'Today', status: 'New' },
    { id: 2, property: '2 BHK Flat', buyer: 'Jane Smith', date: 'Yesterday', status: 'Replied' },
    { id: 3, property: 'Villa Goa', buyer: 'Bob Wilson', date: '2 days ago', status: 'Scheduled' }
  ];

  const propertyPerformance = [
    { name: '3 BHK Apartment', views: 245, enquiries: 12, conversion: '4.9%' },
    { name: '2 BHK Flat', views: 180, enquiries: 8, conversion: '4.4%' },
    { name: 'Commercial Space', views: 89, enquiries: 3, conversion: '3.4%' }
  ];

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="fw-bold">RK Dashboard</h1>
              <p className="text-muted">Real Estate Agent Dashboard</p>
            </div>
            <Button variant="primary" as={Link} to="/add-property">
              <FaPlus className="me-2" />
              Add New Property
            </Button>
          </div>
        </Col>
      </Row>

      {/* Stats Cards */}
      <Row className="mb-4">
        {stats.map((stat, index) => (
          <Col lg={3} md={6} key={index} className="mb-3">
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className={`text-${stat.color} fs-2`}>
                    {stat.icon}
                  </div>
                  <span className="text-success small">
                    <FaChartLine className="me-1" />
                    {stat.change}
                  </span>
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
                  <Button variant="outline-primary" className="w-100" as={Link} to="/my-properties">
                    <FaHome className="me-2" />
                    My Properties
                  </Button>
                </Col>
                <Col md={3} sm={6}>
                  <Button variant="outline-success" className="w-100" as={Link} to="/enquiries-received">
                    <FaEnvelope className="me-2" />
                    Enquiries
                  </Button>
                </Col>
                <Col md={3} sm={6}>
                  <Button variant="outline-info" className="w-100" as={Link} to="/add-property">
                    <FaPlus className="me-2" />
                    Add Property
                  </Button>
                </Col>
                <Col md={3} sm={6}>
                  <Button variant="outline-warning" className="w-100" as={Link} to="/profile">
                    Profile Settings
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Property Performance */}
          <Card className="shadow-sm">
            <Card.Body>
              <h5 className="mb-3">Property Performance</h5>
              <div className="table-responsive">
                <Table hover>
                  <thead>
                    <tr>
                      <th>Property</th>
                      <th>Views</th>
                      <th>Enquiries</th>
                      <th>Conversion Rate</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {propertyPerformance.map((property, index) => (
                      <tr key={index}>
                        <td>{property.name}</td>
                        <td>{property.views}</td>
                        <td>{property.enquiries}</td>
                        <td>
                          <div className="d-flex align-items-center">
                            <ProgressBar 
                              now={parseFloat(property.conversion)} 
                              style={{ width: '60px', height: '6px' }}
                              className="me-2"
                            />
                            {property.conversion}
                          </div>
                        </td>
                        <td>
                          <Button size="sm" variant="outline-primary">
                            Boost
                          </Button>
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
          {/* Recent Enquiries */}
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Recent Enquiries</h5>
                <Button variant="link" as={Link} to="/enquiries-received" size="sm">
                  View All
                </Button>
              </div>
              {recentEnquiries.map((enquiry) => (
                <div key={enquiry.id} className="border-bottom py-3">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h6 className="mb-1">{enquiry.property}</h6>
                      <small className="text-muted">{enquiry.buyer}</small>
                    </div>
                    <div className="text-end">
                      <small className="text-muted d-block">{enquiry.date}</small>
                      <span className={`badge bg-${
                        enquiry.status === 'New' ? 'primary' : 
                        enquiry.status === 'Replied' ? 'success' : 'info'
                      }`}>
                        {enquiry.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </Card.Body>
          </Card>

          {/* Performance Tips */}
          <Card className="shadow-sm">
            <Card.Body>
              <h5 className="mb-3">Performance Tips</h5>
              <ul className="mb-0">
                <li className="mb-2">Respond to enquiries within 2 hours</li>
                <li className="mb-2">Use high-quality property photos</li>
                <li className="mb-2">Update property listings weekly</li>
                <li className="mb-2">Follow up with interested buyers</li>
                <li>Use social media for promotion</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default RKDashboardPage;