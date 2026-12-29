import api from './api';

const enquiryService = {
  // Create enquiry
  createEnquiry: (propertyId, enquiryData) => {
    return api.post(`/enquiries/property/${propertyId}`, enquiryData);
  },

  // Get user's enquiries
  getMyEnquiries: () => {
    return api.get('/enquiries/my-enquiries');
  },

  // Get enquiries for RK's properties
  getReceivedEnquiries: () => {
    return api.get('/enquiries/received');
  },

  // Get single enquiry
  getEnquiry: (id) => {
    return api.get(`/enquiries/${id}`);
  },

  // Update enquiry status
  updateEnquiryStatus: (id, status) => {
    return api.put(`/enquiries/${id}/status`, { status });
  },

  // Add response to enquiry
  addResponse: (id, response) => {
    return api.post(`/enquiries/${id}/response`, { response });
  },

  // Mark enquiry as read
  markAsRead: (id) => {
    return api.put(`/enquiries/${id}/read`);
  },

  // Delete enquiry
  deleteEnquiry: (id) => {
    return api.delete(`/enquiries/${id}`);
  }
};

export default enquiryService;