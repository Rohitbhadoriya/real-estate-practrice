import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { FaUpload, FaSave, FaTimes, FaTrash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useProperties } from '../context/PropertyContext';
import { useAuth } from '../context/AuthContext';

const AddPropertyPage = () => {
  const navigate = useNavigate();
  const { createProperty } = useProperties();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'apartment',
    status: 'available',
    price: '',
    bedrooms: '2',
    bathrooms: '2',
    area: '',
    location: {
      city: '',
      area: '',
      fullAddress: '',
      pincode: ''
    },
    amenities: [],
    furnishing: 'unfurnished',
    facing: 'east',
    constructionAge: '',
    floor: '',
    totalFloors: ''
  });

  const amenitiesList = [
    'Swimming Pool', 'Gym', 'Parking', 'Security', 'Garden',
    'Power Backup', 'Lift', 'Club House', 'Play Area', 'Water Supply',
    'Park', 'Maintenance Staff', 'Rain Water Harvesting', 'Internet',
    'CCTV', 'Fire Safety', 'Shopping Center', 'Hospital', 'School'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Handle nested location object
    if (name.startsWith('location.')) {
      const locationField = name.split('.')[1];
      setFormData({
        ...formData,
        location: {
          ...formData.location,
          [locationField]: value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    
    // Check maximum 10 images
    if (files.length + images.length > 10) {
      toast.error('Maximum 10 images allowed');
      return;
    }
    
    // Validate each file
    const validFiles = files.filter(file => {
      // Check file type
      if (!file.type.startsWith('image/')) {
        toast.error(`${file.name} is not an image file`);
        return false;
      }
      
      // Check file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} is too large (max 5MB)`);
        return false;
      }
      
      return true;
    });
    
    if (validFiles.length > 0) {
      setImages(prev => [...prev, ...validFiles]);
      toast.success(`Added ${validFiles.length} image(s)`);
    }
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleAmenityChange = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };


const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (user?.role !== 'rk') {
    toast.error('Only RK users can add properties');
    navigate('/unauthorized');
    return;
  }
  
  setLoading(true);

  try {
    // Validate required fields
    const requiredFields = ['title', 'description', 'price', 'area'];
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length > 0) {
      toast.error(`Please fill all required fields: ${missingFields.join(', ')}`);
      setLoading(false);
      return;
    }

    if (!formData.location.city || !formData.location.area || !formData.location.fullAddress) {
      toast.error('Please fill all location fields');
      setLoading(false);
      return;
    }

    if (images.length === 0) {
      toast.error('Please upload at least one image');
      setLoading(false);
      return;
    }

    // **FIX: Use different variable name for FormData**
    const formDataToSend = new FormData();
    
    // Append basic fields from state formData
    formDataToSend.append('title', formData.title.trim());
    formDataToSend.append('description', formData.description.trim());
    formDataToSend.append('type', formData.type);
    formDataToSend.append('status', formData.status);
    formDataToSend.append('price', parseFloat(formData.price));
    formDataToSend.append('area', parseFloat(formData.area));
    formDataToSend.append('bedrooms', parseInt(formData.bedrooms) || 0);
    formDataToSend.append('bathrooms', parseInt(formData.bathrooms) || 0);
    formDataToSend.append('furnishing', formData.furnishing);
    formDataToSend.append('facing', formData.facing);
    formDataToSend.append('constructionAge', parseInt(formData.constructionAge) || 0);
    formDataToSend.append('floor', parseInt(formData.floor) || 0);
    formDataToSend.append('totalFloors', parseInt(formData.totalFloors) || 0);
    
    // Append location as JSON string
    const locationObj = {
      city: formData.location.city.trim(),
      area: formData.location.area.trim(),
      fullAddress: formData.location.fullAddress.trim(),
      pincode: formData.location.pincode?.trim() || ''
    };
    formDataToSend.append('location', JSON.stringify(locationObj));
    
    // Append amenities as JSON array
    formDataToSend.append('amenities', JSON.stringify(formData.amenities));
    
    // Append images
    images.forEach((image, index) => {
      formDataToSend.append('images', image);
      console.log(`Appended image ${index + 1}:`, {
        fieldname: 'images',
        filename: image.name,
        size: image.size,
        type: image.type
      });
    });

    // Debug: Check what's being sent
    console.log('=== FINAL FORM DATA CHECK ===');
    console.log('Total images:', images.length);
    for (let [key, value] of formDataToSend.entries()) {
      if (value instanceof File) {
        console.log(`${key}: File - ${value.name} (${value.size} bytes, ${value.type})`);
      } else {
        console.log(`${key}:`, value);
      }
    }

    // **Option 1: Use PropertyContext (recommended)**
    console.log('Making API call through PropertyContext...');
    await createProperty(formDataToSend);
    
    toast.success('Property added successfully!');
    navigate('/my-properties');
    
    /* 
    // **Option 2: Direct API call (for debugging)**
    const token = localStorage.getItem('token');
    console.log('Making direct API call with token:', token ? 'Present' : 'Missing');
    
    const response = await fetch('http://localhost:5000/api/properties', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formDataToSend
    });
    
    const data = await response.json();
    console.log('Direct API Response:', data);
    
    if (data.success) {
      toast.success('Property added successfully!');
      navigate('/my-properties');
    } else {
      throw new Error(data.message || 'Failed to add property');
    }
    */
    
  } catch (error) {
    console.error('Add property error:', error);
    toast.error(error.message || 'Failed to add property');
  } finally {
    setLoading(false);
  }
};


  // Preview image URLs
  const imagePreviews = images.map(image => URL.createObjectURL(image));

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="fw-bold">Add New Property</h1>
              <p className="text-muted">Fill in the details to list your property</p>
            </div>
            <Button 
              variant="outline-secondary" 
              onClick={() => navigate('/my-properties')}
            >
              <FaTimes className="me-2" />
              Cancel
            </Button>
          </div>
        </Col>
      </Row>

      <Form onSubmit={handleSubmit}>
        <Row>
          <Col lg={8}>
            {/* Basic Information Card */}
            <Card className="shadow-sm mb-4">
              <Card.Body>
                <h5 className="mb-4">
                  Basic Information
                  <span className="text-danger"> *</span>
                </h5>
                
                <Form.Group className="mb-3">
                  <Form.Label>Property Title <span className="text-danger">*</span></Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    placeholder="e.g., Beautiful 3 BHK Apartment in Prime Location"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    maxLength={200}
                  />
                  <Form.Text className="text-muted">
                    Make it attractive and descriptive
                  </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Description <span className="text-danger">*</span></Form.Label>
                  <Form.Control
                    as="textarea"
                    name="description"
                    rows={4}
                    placeholder="Describe your property in detail. Include features, nearby facilities, etc."
                    value={formData.description}
                    onChange={handleChange}
                    required
                    maxLength={2000}
                  />
                  <Form.Text className="text-muted">
                    {formData.description.length}/2000 characters
                  </Form.Text>
                </Form.Group>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Property Type <span className="text-danger">*</span></Form.Label>
                      <Form.Select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        required
                      >
                        <option value="apartment">Apartment</option>
                        <option value="house">Independent House</option>
                        <option value="villa">Villa</option>
                        <option value="flat">Flat</option>
                        <option value="commercial">Commercial</option>
                        <option value="land">Plot/Land</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Status <span className="text-danger">*</span></Form.Label>
                      <Form.Select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        required
                      >
                        <option value="available">Available</option>
                        <option value="sold">Sold</option>
                        <option value="rented">Rented</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Price (₹) <span className="text-danger">*</span></Form.Label>
                      <Form.Control
                        type="number"
                        name="price"
                        placeholder="Enter price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                        min="0"
                      />
                      <Form.Text className="text-muted">
                        Total price of the property
                      </Form.Text>
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Bedrooms</Form.Label>
                      <Form.Select
                        name="bedrooms"
                        value={formData.bedrooms}
                        onChange={handleChange}
                      >
                        <option value="0">Studio</option>
                        <option value="1">1 BHK</option>
                        <option value="2">2 BHK</option>
                        <option value="3">3 BHK</option>
                        <option value="4">4 BHK</option>
                        <option value="5">5+ BHK</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Bathrooms</Form.Label>
                      <Form.Select
                        name="bathrooms"
                        value={formData.bathrooms}
                        onChange={handleChange}
                      >
                        <option value="0">0</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4+</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Area (sq.ft.) <span className="text-danger">*</span></Form.Label>
                      <Form.Control
                        type="number"
                        name="area"
                        placeholder="Carpet area"
                        value={formData.area}
                        onChange={handleChange}
                        required
                        min="0"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Floor</Form.Label>
                      <Form.Control
                        type="number"
                        name="floor"
                        placeholder="Floor number"
                        value={formData.floor}
                        onChange={handleChange}
                        min="0"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Total Floors</Form.Label>
                      <Form.Control
                        type="number"
                        name="totalFloors"
                        placeholder="Total floors in building"
                        value={formData.totalFloors}
                        onChange={handleChange}
                        min="0"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Furnishing</Form.Label>
                      <Form.Select
                        name="furnishing"
                        value={formData.furnishing}
                        onChange={handleChange}
                      >
                        <option value="unfurnished">Unfurnished</option>
                        <option value="semi-furnished">Semi-Furnished</option>
                        <option value="fully-furnished">Fully Furnished</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Facing</Form.Label>
                      <Form.Select
                        name="facing"
                        value={formData.facing}
                        onChange={handleChange}
                      >
                        <option value="east">East</option>
                        <option value="west">West</option>
                        <option value="north">North</option>
                        <option value="south">South</option>
                        <option value="north-east">North-East</option>
                        <option value="north-west">North-West</option>
                        <option value="south-east">South-East</option>
                        <option value="south-west">South-West</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Construction Age (Years)</Form.Label>
                  <Form.Control
                    type="number"
                    name="constructionAge"
                    placeholder="Age of construction in years"
                    value={formData.constructionAge}
                    onChange={handleChange}
                    min="0"
                  />
                </Form.Group>
              </Card.Body>
            </Card>

            {/* Location Details Card */}
            <Card className="shadow-sm mb-4">
              <Card.Body>
                <h5 className="mb-4">
                  Location Details
                  <span className="text-danger"> *</span>
                </h5>
                
                <Form.Group className="mb-3">
                  <Form.Label>Area/Locality <span className="text-danger">*</span></Form.Label>
                  <Form.Control
                    type="text"
                    name="location.area"
                    placeholder="e.g., Andheri West, Bandra, Koramangala"
                    value={formData.location.area}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>City <span className="text-danger">*</span></Form.Label>
                  <Form.Control
                    type="text"
                    name="location.city"
                    placeholder="City"
                    value={formData.location.city}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Full Address <span className="text-danger">*</span></Form.Label>
                  <Form.Control
                    as="textarea"
                    name="location.fullAddress"
                    rows={3}
                    placeholder="Enter complete address with landmark"
                    value={formData.location.fullAddress}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Pincode</Form.Label>
                  <Form.Control
                    type="text"
                    name="location.pincode"
                    placeholder="6-digit pincode"
                    value={formData.location.pincode}
                    onChange={handleChange}
                    pattern="[0-9]{6}"
                    maxLength={6}
                  />
                </Form.Group>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            {/* Amenities Card */}
            <Card className="shadow-sm mb-4">
              <Card.Body>
                <h5 className="mb-4">Amenities & Features</h5>
                <div className="amenities-grid">
                  {amenitiesList.map((amenity) => (
                    <Form.Check
                      key={amenity}
                      type="checkbox"
                      id={`amenity-${amenity}`}
                      label={amenity}
                      checked={formData.amenities.includes(amenity)}
                      onChange={() => handleAmenityChange(amenity)}
                      className="mb-2"
                    />
                  ))}
                </div>
                <Form.Text className="text-muted">
                  Select all applicable amenities
                </Form.Text>
              </Card.Body>
            </Card>

            {/* Upload Images Card */}
            <Card className="shadow-sm mb-4">
              <Card.Body>
                <h5 className="mb-4">
                  Upload Images
                  <span className="text-danger"> *</span>
                </h5>
                
                <div className="upload-area border rounded p-4 text-center mb-3">
                  <FaUpload className="fs-1 text-muted mb-3" />
                  <p className="text-muted mb-3">
                    Drag & drop images or click to browse
                  </p>
                  <Form.Group>
                    <Form.Control
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageChange}
                      className="mb-3"
                    />
                  </Form.Group>
                  
                  <small className="d-block text-muted">
                    Maximum 10 images, 5MB each
                  </small>
                </div>
                
                {/* Image Previews */}
                {images.length > 0 && (
                  <div className="mt-4">
                    <h6>Selected Images ({images.length}/10)</h6>
                    <div className="row row-cols-3 g-2 mt-2">
                      {imagePreviews.map((preview, index) => (
                        <div key={index} className="col">
                          <div className="position-relative">
                            <img 
                              src={preview} 
                              alt={`preview-${index}`}
                              className="img-thumbnail w-100"
                              style={{ height: '100px', objectFit: 'cover' }}
                            />
                            <Button
                              variant="danger"
                              size="sm"
                              className="position-absolute top-0 end-0 rounded-circle"
                              style={{ width: '24px', height: '24px', padding: 0 }}
                              onClick={() => removeImage(index)}
                              title="Remove image"
                            >
                              <FaTrash size={12} />
                            </Button>
                            <div className="text-center small mt-1">
                              Image {index + 1}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card.Body>
            </Card>

            {/* Publish Card */}
            <Card className="shadow-sm">
              <Card.Body>
                <h5 className="mb-4">Publish Property</h5>
                
                <Alert variant="info" className="mb-4">
                  <small>
                    <strong>Important:</strong> Your property will be reviewed 
                    before publishing. This usually takes 24-48 hours.
                  </small>
                </Alert>
                
                <div className="d-grid gap-2">
                  <Button 
                    variant="primary" 
                    type="submit"
                    disabled={loading || images.length === 0}
                    size="lg"
                    className="py-3"
                  >
                    <FaSave className="me-2" />
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Publishing...
                      </>
                    ) : 'Publish Property'}
                  </Button>
                  
                  <Button 
                    variant="outline-secondary"
                    onClick={() => navigate('/my-properties')}
                    disabled={loading}
                  >
                    <FaTimes className="me-2" />
                    Cancel & Return
                  </Button>
                </div>
                
                <div className="mt-4">
                  <h6>Submission Checklist:</h6>
                  <ul className="small text-muted mb-0">
                    <li className={formData.title ? 'text-success' : ''}>
                      ✓ Property title filled
                    </li>
                    <li className={formData.description ? 'text-success' : ''}>
                      ✓ Description provided
                    </li>
                    <li className={formData.price ? 'text-success' : ''}>
                      ✓ Price specified
                    </li>
                    <li className={formData.area ? 'text-success' : ''}>
                      ✓ Area specified
                    </li>
                    <li className={formData.location.city && formData.location.area ? 'text-success' : ''}>
                      ✓ Location details provided
                    </li>
                    <li className={images.length > 0 ? 'text-success' : 'text-danger'}>
                      {images.length > 0 ? '✓ Images uploaded' : '✗ Upload at least 1 image'}
                    </li>
                  </ul>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Form>
      
      <style jsx>{`
        .amenities-grid {
          max-height: 300px;
          overflow-y: auto;
          padding-right: 10px;
        }
        .amenities-grid::-webkit-scrollbar {
          width: 5px;
        }
        .amenities-grid::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .amenities-grid::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 5px;
        }
      `}</style>
    </Container>
  );
};

export default AddPropertyPage;