import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Container, Row, Col, Button, Form, Dropdown, Badge } from 'react-bootstrap';
import { 
  FaFilter, 
  FaTh, 
  FaList, 
  FaSortAmountDown, 
  FaSortAmountUp,
  FaTimes
} from 'react-icons/fa';
import PropertyCard from '../components/properties/PropertyCard';
import PropertyFilters from '../components/properties/PropertyFilters';
import LoadingSpinner from '../components/common/LoadingSpinner';
import PaginationComponent from '../components/common/Pagination';
import { useProperties } from '../context/PropertyContext';

const PropertiesPage = () => {
  const { 
    properties, 
    loading, 
    pagination, 
    filters, 
    fetchProperties,
    clearFilters 
  } = useProperties();

  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('createdAt_desc');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchProperties({ sort: sortBy });
  }, [fetchProperties, sortBy]);

  const handlePageChange = (page) => {
    fetchProperties({ page, sort: sortBy });
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
  };

  const handleClearFilters = () => {
    clearFilters();
  };

  const sortOptions = [
    { value: 'createdAt_desc', label: 'Newest First', icon: <FaSortAmountDown /> },
    { value: 'createdAt_asc', label: 'Oldest First', icon: <FaSortAmountUp /> },
    { value: 'price_asc', label: 'Price: Low to High', icon: <FaSortAmountDown /> },
    { value: 'price_desc', label: 'Price: High to Low', icon: <FaSortAmountUp /> },
    { value: 'area_desc', label: 'Largest First', icon: <FaSortAmountDown /> },
    { value: 'area_asc', label: 'Smallest First', icon: <FaSortAmountUp /> },
  ];

  const activeFiltersCount = Object.values(filters).filter(value => {
    if (Array.isArray(value)) return value.length > 0;
    return value !== '';
  }).length;

  return (
    <>
      <Helmet>
        <title>Browse Properties | RealEstatePro</title>
        <meta 
          name="description" 
          content="Browse our extensive collection of properties for sale and rent. Find your perfect property with advanced filters." 
        />
      </Helmet>

      <Container className="py-5">
        <Row className="mb-4">
          <Col>
            <h1 className="fw-bold mb-2">Browse Properties</h1>
            <p className="text-muted">
              {pagination.total} properties found
            </p>
          </Col>
        </Row>

        {/* Mobile Filter Toggle */}
        <Row className="mb-4 d-lg-none">
          <Col>
            <Button
              variant="outline-primary"
              className="w-100 d-flex align-items-center justify-content-center"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FaFilter className="me-2" />
              Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </Button>
          </Col>
        </Row>

        <Row>
          {/* Filters Sidebar */}
          <Col lg={3} className={`mb-4 ${showFilters ? 'd-block' : 'd-none d-lg-block'}`}>
            <PropertyFilters />
            
            {activeFiltersCount > 0 && (
              <div className="mt-3">
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={handleClearFilters}
                  className="w-100 d-flex align-items-center justify-content-center"
                >
                  <FaTimes className="me-2" />
                  Clear All Filters
                </Button>
              </div>
            )}
          </Col>

          {/* Properties List */}
          <Col lg={9}>
            {/* Toolbar */}
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 p-3 bg-light rounded-3">
              <div className="d-flex align-items-center gap-3">
                <div className="btn-group" role="group">
                  <Button
                    variant={viewMode === 'grid' ? 'primary' : 'outline-secondary'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                  >
                    <FaTh />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'primary' : 'outline-secondary'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                  >
                    <FaList />
                  </Button>
                </div>

                {activeFiltersCount > 0 && (
                  <Badge bg="primary" className="fs-6">
                    {activeFiltersCount} filter{activeFiltersCount !== 1 ? 's' : ''} active
                  </Badge>
                )}
              </div>

              <div className="d-flex align-items-center gap-3">
                <Form.Select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value)}
                  size="sm"
                  style={{ width: '200px' }}
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Form.Select>

                <div className="text-muted">
                  Showing {(pagination.page - 1) * pagination.limit + 1} -{' '}
                  {Math.min(pagination.page * pagination.limit, pagination.total)} of{' '}
                  {pagination.total} properties
                </div>
              </div>
            </div>

            {/* Properties Grid/List */}
            {loading ? (
              <LoadingSpinner />
            ) : properties.length === 0 ? (
              <div className="text-center py-5">
                <h4 className="mb-3">No properties found</h4>
                <p className="text-muted mb-4">
                  Try adjusting your filters or search criteria
                </p>
                <Button
                  variant="outline-primary"
                  onClick={handleClearFilters}
                >
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <>
                <Row className={`g-4 ${viewMode === 'list' ? 'row-cols-1' : 'row-cols-1 row-cols-md-2 row-cols-lg-3'}`}>
                  {properties.map(property => (
                    <Col key={property._id}>
                      <PropertyCard property={property} />
                    </Col>
                  ))}
                </Row>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="mt-5">
                    <PaginationComponent
                      currentPage={pagination.page}
                      totalPages={pagination.totalPages}
                      onPageChange={handlePageChange}
                    />
                  </div>
                )}
              </>
            )}
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default PropertiesPage;