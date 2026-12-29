import api from './api';

const propertyService = {
  getProperties: (params = {}) => {
    return api.get('/properties', { params });
  },

  getProperty: (id) => {
    return api.get(`/properties/${id}`);
  },

  // FIXED: FormData handling
  createProperty: (propertyData) => {
    // propertyData is FormData object
    // axios will handle Content-Type automatically
    return api.post('/properties', propertyData);
  },

  updateProperty: (id, propertyData) => {
    return api.put(`/properties/${id}`, propertyData);
  },

  deleteProperty: (id) => {
    return api.delete(`/properties/${id}`);
  },

  getMyProperties: () => {
    return api.get('/properties/my-properties');
  },

  toggleFavorite: (propertyId) => {
    return api.post(`/properties/${propertyId}/favorite`);
  },

  getFavorites: () => {
    return api.get('/properties/favorites');
  },
};

export default propertyService;