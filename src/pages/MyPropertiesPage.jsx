import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Table, Dropdown } from 'react-bootstrap';
import { FaPlus, FaEye, FaEdit, FaTrash, FaEllipsisV, FaRupeeSign } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const MyPropertiesPage = () => {
  const [properties, setProperties] = useState([
    { id: 1, title: '3 BHK Luxury Apartment', type: 'Apartment', status: 'active', price: '₹75,00,000', views: 245, enquiries: 12, date: '2024-01-15' },
    { id: 2, title: '2 BHK Flat in Pune', type: 'Flat', status: 'pending', price: '₹45,00,000', views: 120, enquiries: 5, date: '2024-01-20' },
    { id: 3, title: 'Commercial Space Mumbai', type: 'Commercial', status: 'active', price: '₹2,50,00,000', views: 89, enquiries: 8, date: '2024-01-10' },
    { id: 4, title: 'Villa in Goa', type: 'Villa', status: 'inactive', price: '₹1,20,00,000', views: 300, enquiries: 15, date: '2024-01-05' }
  ]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      setProperties(properties.filter(p => p.id !== id));
      toast.success('Property deleted successfully');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active': return <Badge bg="success">Active</Badge>;
      case 'pending': return <Badge bg="warning">Pending</Badge>;
      case 'inactive': return <Badge bg="secondary">Inactive</Badge>;
      default: return <Badge bg="secondary">Unknown</Badge>;
    }
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="fw-bold">My Properties</h1>
              <p className="text-muted">Manage your property listings</p>
            </div>
            <Button variant="primary" as={Link} to="/add-property">
              <FaPlus className="me-2" />
              Add New Property
            </Button>
          </div>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={3} sm={6} className="mb-3">
          <Card className="border-0 shadow-sm">
            <Card.Body className="text-center">
              <h2 className="fw-bold text-primary">{properties.length}</h2>
              <p className="text-muted mb-0">Total Properties</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="border-0 shadow-sm">
            <Card.Body className="text-center">
              <h2 className="fw-bold text-success">{properties.filter(p => p.status === 'active').length}</h2>
              <p className="text-muted mb-0">Active</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="border-0 shadow-sm">
            <Card.Body className="text-center">
              <h2 className="fw-bold text-warning">{properties.filter(p => p.status === 'pending').length}</h2>
              <p className="text-muted mb-0">Pending</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="border-0 shadow-sm">
            <Card.Body className="text-center">
              <h2 className="fw-bold text-info">{properties.reduce((acc, p) => acc + p.enquiries, 0)}</h2>
              <p className="text-muted mb-0">Total Enquiries</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover className="mb-0">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Price</th>
                  <th>Views</th>
                  <th>Enquiries</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {properties.map((property) => (
                  <tr key={property.id}>
                    <td>
                      <div>
                        <strong>{property.title}</strong>
                      </div>
                    </td>
                    <td>{property.type}</td>
                    <td>{getStatusBadge(property.status)}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        <FaRupeeSign className="me-1" />
                        {property.price}
                      </div>
                    </td>
                    <td>{property.views}</td>
                    <td>{property.enquiries}</td>
                    <td>{property.date}</td>
                    <td>
                      <Dropdown>
                        <Dropdown.Toggle variant="link" id="dropdown-actions">
                          <FaEllipsisV />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item as={Link} to={`/properties/${property.id}`}>
                            <FaEye className="me-2" />
                            View
                          </Dropdown.Item>
                          <Dropdown.Item as={Link} to={`/edit-property/${property.id}`}>
                            <FaEdit className="me-2" />
                            Edit
                          </Dropdown.Item>
                          <Dropdown.Item onClick={() => handleDelete(property.id)}>
                            <FaTrash className="me-2" />
                            Delete
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>

      <Row className="mt-4">
        <Col>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <h5 className="mb-3">Tips for Better Listings</h5>
              <ul className="mb-0">
                <li>Add high-quality photos of your property</li>
                <li>Provide detailed description with amenities</li>
                <li>Keep your contact information updated</li>
                <li>Respond to enquiries promptly</li>
                <li>Update property status regularly</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default MyPropertiesPage;