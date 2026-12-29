import React from 'react';
import { Container, Row, Col, Card, Table, Dropdown, Button } from 'react-bootstrap';
import { FaChartLine, FaUsers, FaHome, FaEye, FaCalendar, FaDownload } from 'react-icons/fa';

const SiteAnalyticsPage = () => {
  const stats = [
    { label: 'Total Visitors', value: '24,589', change: '+12.5%', icon: <FaUsers />, color: 'primary' },
    { label: 'Total Properties', value: '5,678', change: '+5.2%', icon: <FaHome />, color: 'success' },
    { label: 'Page Views', value: '1,45,230', change: '+8.7%', icon: <FaEye />, color: 'info' },
    { label: 'Avg. Session', value: '4m 32s', change: '+0.5%', icon: <FaCalendar />, color: 'warning' }
  ];

  const topPages = [
    { page: '/properties', visits: '12,450', bounce: '32%', duration: '3m 45s' },
    { page: '/', visits: '10,230', bounce: '28%', duration: '2m 15s' },
    { page: '/property/101', visits: '8,450', bounce: '35%', duration: '5m 20s' },
    { page: '/login', visits: '6,780', bounce: '45%', duration: '1m 30s' },
    { page: '/register', visits: '5,230', bounce: '50%', duration: '2m 00s' }
  ];

  const userDemographics = [
    { location: 'Maharashtra', users: '35%', growth: '+5%' },
    { location: 'Delhi', users: '22%', growth: '+3%' },
    { location: 'Karnataka', users: '18%', growth: '+7%' },
    { location: 'Tamil Nadu', users: '15%', growth: '+2%' },
    { location: 'Others', users: '10%', growth: '+1%' }
  ];

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="fw-bold">Site Analytics</h1>
              <p className="text-muted">Website performance and user statistics</p>
            </div>
            <Dropdown>
              <Dropdown.Toggle variant="outline-primary">
                <FaCalendar className="me-2" />
                Last 30 Days
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item>Last 7 Days</Dropdown.Item>
                <Dropdown.Item>Last 30 Days</Dropdown.Item>
                <Dropdown.Item>Last 90 Days</Dropdown.Item>
                <Dropdown.Item>This Year</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </Col>
      </Row>

      {/* Stats Cards */}
      <Row className="mb-4">
        {stats.map((stat, index) => (
          <Col lg={3} md={6} key={index} className="mb-3">
            <Card className="border-0 shadow-sm">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className={`text-${stat.color} fs-2`}>
                    {stat.icon}
                  </div>
                  <div className="text-end">
                    <span className={`badge bg-${stat.change.includes('+') ? 'success' : 'danger'}`}>
                      {stat.change}
                    </span>
                  </div>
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
          {/* Traffic Overview */}
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Traffic Overview</h5>
                <Button variant="outline-primary" size="sm">
                  <FaDownload className="me-2" />
                  Export
                </Button>
              </div>
              <div className="p-4 text-center border rounded bg-light">
                <FaChartLine className="text-muted fs-1 mb-3" />
                <h5>Traffic Analytics Chart</h5>
                <p className="text-muted mb-0">
                  Chart visualization would appear here
                </p>
                <small className="text-muted">
                  Integration with analytics service required
                </small>
              </div>
            </Card.Body>
          </Card>

          {/* Top Pages */}
          <Card className="shadow-sm">
            <Card.Body>
              <h5 className="mb-3">Top Pages</h5>
              <div className="table-responsive">
                <Table hover className="mb-0">
                  <thead>
                    <tr>
                      <th>Page</th>
                      <th>Visits</th>
                      <th>Bounce Rate</th>
                      <th>Avg. Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topPages.map((page, index) => (
                      <tr key={index}>
                        <td>
                          <code>{page.page}</code>
                        </td>
                        <td>
                          <strong>{page.visits}</strong>
                        </td>
                        <td>
                          <span className={`badge bg-${parseInt(page.bounce) < 40 ? 'success' : 'warning'}`}>
                            {page.bounce}
                          </span>
                        </td>
                        <td>{page.duration}</td>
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
          {/* User Demographics */}
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <h5 className="mb-3">User Demographics</h5>
              {userDemographics.map((demo, index) => (
                <div key={index} className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span>{demo.location}</span>
                    <span className="fw-bold">{demo.users}</span>
                  </div>
                  <div className="progress" style={{ height: '8px' }}>
                    <div 
                      className="progress-bar" 
                      role="progressbar" 
                      style={{ width: demo.users }}
                    ></div>
                  </div>
                  <small className="text-muted">Growth: {demo.growth}</small>
                </div>
              ))}
            </Card.Body>
          </Card>

          {/* Traffic Sources */}
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <h5 className="mb-3">Traffic Sources</h5>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>Direct</span>
                  <span className="fw-bold">42%</span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div className="progress-bar bg-primary" style={{ width: '42%' }}></div>
                </div>
              </div>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>Search Engines</span>
                  <span className="fw-bold">35%</span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div className="progress-bar bg-success" style={{ width: '35%' }}></div>
                </div>
              </div>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>Social Media</span>
                  <span className="fw-bold">18%</span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div className="progress-bar bg-info" style={{ width: '18%' }}></div>
                </div>
              </div>
              <div>
                <div className="d-flex justify-content-between mb-1">
                  <span>Referrals</span>
                  <span className="fw-bold">5%</span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div className="progress-bar bg-warning" style={{ width: '5%' }}></div>
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Device Breakdown */}
          <Card className="shadow-sm">
            <Card.Body>
              <h5 className="mb-3">Device Breakdown</h5>
              <div className="text-center">
                <div className="mb-3">
                  <div className="fs-1">📱</div>
                  <h4>Mobile</h4>
                  <p className="text-muted mb-0">65% of traffic</p>
                </div>
                <div className="mb-3">
                  <div className="fs-1">💻</div>
                  <h4>Desktop</h4>
                  <p className="text-muted mb-0">30% of traffic</p>
                </div>
                <div>
                  <div className="fs-1">📱</div>
                  <h4>Tablet</h4>
                  <p className="text-muted mb-0">5% of traffic</p>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default SiteAnalyticsPage;