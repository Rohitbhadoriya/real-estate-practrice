import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Container, Row, Col, Button, Card, Form, InputGroup } from 'react-bootstrap';
import { 
  FaSearch, 
  FaHome, 
  FaBuilding, 
  FaCity, 
  FaChartLine, 
  FaStar,
  FaShieldAlt,
  FaUserFriends,
  FaArrowRight
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/properties/PropertyCard';
import SearchBar from '../components/common/SearchBar';
import { useProperties } from '../context/PropertyContext';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { fetchFeaturedProperties, featuredProperties, loading } = useProperties();
  const { isAuthenticated, user } = useAuth();
  const [stats, setStats] = useState({
    totalProperties: 1250,
    happyClients: 850,
    propertiesSold: 520,
    awardsWon: 25
  });

  useEffect(() => {
    fetchFeaturedProperties();
  }, [fetchFeaturedProperties]);

  const propertyTypes = [
    {
      icon: <FaHome />,
      title: 'Houses',
      count: '450+',
      description: 'Beautiful family homes',
      link: '/properties?type=house'
    },
    {
      icon: <FaBuilding />,
      title: 'Apartments',
      count: '320+',
      description: 'Modern apartments',
      link: '/properties?type=apartment'
    },
    {
      icon: <FaCity />,
      title: 'Commercial',
      count: '180+',
      description: 'Business properties',
      link: '/properties?type=commercial'
    },
    {
      icon: <FaChartLine />,
      title: 'Investments',
      count: '95+',
      description: 'High ROI properties',
      link: '/properties?status=for_sale&investment=true'
    }
  ];

  const features = [
    {
      icon: <FaShieldAlt />,
      title: 'Verified Properties',
      description: 'All properties are thoroughly verified for authenticity'
    },
    {
      icon: <FaStar />,
      title: 'Premium Listings',
      description: 'Top-quality properties with detailed information'
    },
    {
      icon: <FaUserFriends />,
      title: 'Expert Agents',
      description: 'Professional agents to assist you'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Find Your Dream Property | RealEstatePro</title>
        <meta 
          name="description" 
          content="Discover premium properties for sale and rent. Find your dream home with our verified listings and expert agents." 
        />
      </Helmet>

      {/* Hero Section */}
      <section className="hero-section position-relative overflow-hidden">
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"></div>
        <Container className="position-relative py-5 my-5">
          <Row className="align-items-center min-vh-50">
            <Col lg={6} className="text-white">
              <h1 className="display-4 fw-bold mb-4">
                Find Your Perfect <span className="text-primary">Property</span>
              </h1>
              <p className="lead mb-5">
                Discover thousands of verified properties for sale and rent. 
                Your dream home is just a search away.
              </p>
              
              <div className="d-flex flex-wrap gap-3">
                <Button as={Link} to="/properties" variant="primary" size="lg">
                  Browse Properties <FaArrowRight className="ms-2" />
                </Button>
                {!isAuthenticated && (
                  <Button as={Link} to="/register" variant="outline-light" size="lg">
                    List Property
                  </Button>
                )}
                {isAuthenticated && user?.role === 'rk' && (
                  <Button as={Link} to="/add-property" variant="outline-light" size="lg">
                    Add Property
                  </Button>
                )}
              </div>
            </Col>
          </Row>
        </Container>

        {/* Search Bar Overlay */}
        <div className="position-absolute bottom-0 start-50 translate-middle-x w-100 pb-5">
          <Container>
            <div className="bg-white rounded-3 shadow-lg p-4">
              <SearchBar />
            </div>
          </Container>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="g-4">
            <Col md={3} sm={6}>
              <div className="text-center">
                <h2 className="display-4 fw-bold text-primary">{stats.totalProperties}+</h2>
                <p className="text-muted">Properties Listed</p>
              </div>
            </Col>
            <Col md={3} sm={6}>
              <div className="text-center">
                <h2 className="display-4 fw-bold text-primary">{stats.happyClients}+</h2>
                <p className="text-muted">Happy Clients</p>
              </div>
            </Col>
            <Col md={3} sm={6}>
              <div className="text-center">
                <h2 className="display-4 fw-bold text-primary">{stats.propertiesSold}+</h2>
                <p className="text-muted">Properties Sold</p>
              </div>
            </Col>
            <Col md={3} sm={6}>
              <div className="text-center">
                <h2 className="display-4 fw-bold text-primary">{stats.awardsWon}+</h2>
                <p className="text-muted">Awards Won</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Featured Properties */}
      <section className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3">Featured Properties</h2>
            <p className="text-muted">
              Discover our handpicked selection of premium properties
            </p>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <Row className="g-4">
              {featuredProperties.slice(0, 6).map(property => (
                <Col key={property._id} lg={4} md={6}>
                  <PropertyCard property={property} />
                </Col>
              ))}
            </Row>
          )}

          <div className="text-center mt-5">
            <Button as={Link} to="/properties" variant="outline-primary" size="lg">
              View All Properties
            </Button>
          </div>
        </Container>
      </section>

      {/* Property Types */}
      <section className="py-5 bg-light">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3">Browse By Property Type</h2>
            <p className="text-muted">
              Find properties that match your needs
            </p>
          </div>

          <Row className="g-4">
            {propertyTypes.map((type, index) => (
              <Col key={index} md={3} sm={6}>
                <Card as={Link} to={type.link} className="text-decoration-none h-100 border-0 shadow-sm hover-shadow transition-all">
                  <Card.Body className="text-center p-4">
                    <div className="icon-wrapper mb-3">
                      <div className="bg-primary bg-opacity-10 rounded-circle p-3 d-inline-block">
                        <div className="text-primary fs-3">{type.icon}</div>
                      </div>
                    </div>
                    <Card.Title className="h5">{type.title}</Card.Title>
                    <Card.Text className="text-muted">{type.description}</Card.Text>
                    <div className="mt-3">
                      <span className="fw-bold text-dark">{type.count} Properties</span>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3">Why Choose RealEstatePro</h2>
            <p className="text-muted">
              We provide the best real estate experience
            </p>
          </div>

          <Row className="g-4">
            {features.map((feature, index) => (
              <Col key={index} md={4}>
                <div className="text-center p-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-3 d-inline-block mb-4">
                    <div className="text-primary fs-2">{feature.icon}</div>
                  </div>
                  <h4 className="h5 mb-3">{feature.title}</h4>
                  <p className="text-muted">{feature.description}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
};

export default HomePage;