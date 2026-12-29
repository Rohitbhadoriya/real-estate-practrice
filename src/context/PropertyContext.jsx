import React, { createContext, useState, useContext, useCallback } from 'react';
import { toast } from 'react-hot-toast';
import propertyService from '../services/propertyService';

const PropertyContext = createContext();

export const useProperties = () => {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error('useProperties must be used within PropertyProvider');
  }
  return context;
};

export const PropertyProvider = ({ children }) => {
  const [properties, setProperties] = useState([]);
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [property, setProperty] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1
  });
  const [filters, setFilters] = useState({
    type: '',
    status: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    location: '',
    amenities: []
  });

  const fetchProperties = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const response = await propertyService.getProperties({
        ...filters,
        ...params,
        page: pagination.page,
        limit: pagination.limit
      });
      
      if (response.data && response.data.success) {
        setProperties(response.data.data?.properties || []);
        setPagination(response.data.data?.pagination || {
          page: 1,
          limit: 12,
          total: 0,
          totalPages: 1
        });
      } else {
        setProperties([]);
      }
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch properties');
      console.error('Fetch properties error:', error);
      return null;
    } finally {
      setLoading(false);
    }
  }, [filters, pagination.page, pagination.limit]);

  const fetchFeaturedProperties = useCallback(async () => {
    try {
      const response = await propertyService.getFeaturedProperties();
      if (response.data && response.data.success) {
        setFeaturedProperties(response.data.data || []);
      } else {
        setFeaturedProperties([]);
      }
    } catch (error) {
      console.error('Fetch featured properties error:', error);
      setFeaturedProperties([]);
    }
  }, []);

  const fetchPropertyById = useCallback(async (id) => {
    setLoading(true);
    try {
      const response = await propertyService.getProperty(id);
      if (response.data && response.data.success) {
        setProperty(response.data.data?.property || null);
        return response.data.data?.property || null;
      }
      return null;
    } catch (error) {
      toast.error('Failed to fetch property details');
      console.error('Fetch property error:', error);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchFavorites = useCallback(async () => {
    try {
      const response = await propertyService.getFavorites();
      if (response.data && response.data.success) {
        setFavorites(response.data.data?.properties || []);
      } else {
        setFavorites([]);
      }
    } catch (error) {
      console.error('Fetch favorites error:', error);
      setFavorites([]);
    }
  }, []);

  const toggleFavorite = useCallback(async (propertyId) => {
    try {
      const response = await propertyService.toggleFavorite(propertyId);
      const responseData = response.data;
      
      if (responseData.success) {
        const isFavorite = responseData.data?.isFavorite || false;
        
        if (isFavorite) {
          setFavorites(prev => [...prev, propertyId]);
          toast.success('Added to favorites');
        } else {
          setFavorites(prev => prev.filter(id => id !== propertyId));
          toast.success('Removed from favorites');
        }
        
        return isFavorite;
      }
      return null;
    } catch (error) {
      toast.error('Failed to update favorites');
      console.error('Toggle favorite error:', error);
      return null;
    }
  }, []);

  // FIXED: createProperty function
  const createProperty = async (propertyData) => {
    setLoading(true);
    try {
      console.log('Creating property...');
      
      const response = await propertyService.createProperty(propertyData);
      console.log('Create property response:', response.data);
      
      if (response.data && response.data.success) {
        const newProperty = response.data.data?.property;
        if (newProperty) {
          setProperties(prev => [newProperty, ...prev]);
        }
        toast.success('Property created successfully');
        return response.data;
      } else {
        throw new Error(response.data?.message || 'Failed to create property');
      }
    } catch (error) {
      console.error('Create property error:', error);
      
      let errorMessage = 'Failed to create property';
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast.error(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateProperty = async (id, propertyData) => {
    setLoading(true);
    try {
      const response = await propertyService.updateProperty(id, propertyData);
      
      if (response.data && response.data.success) {
        const updatedProperty = response.data.data?.property;
        if (updatedProperty) {
          setProperties(prev => prev.map(p => 
            p._id === id ? updatedProperty : p
          ));
          setProperty(updatedProperty);
        }
        toast.success('Property updated successfully');
        return response.data;
      } else {
        throw new Error(response.data?.message || 'Failed to update property');
      }
    } catch (error) {
      console.error('Update property error:', error);
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error ||
                          error.message ||
                          'Failed to update property';
      toast.error(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deleteProperty = async (id) => {
    setLoading(true);
    try {
      const response = await propertyService.deleteProperty(id);
      
      if (response.data && response.data.success) {
        setProperties(prev => prev.filter(p => p._id !== id));
        setProperty(null);
        toast.success('Property deleted successfully');
      } else {
        throw new Error(response.data?.message || 'Failed to delete property');
      }
    } catch (error) {
      console.error('Delete property error:', error);
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error ||
                          error.message ||
                          'Failed to delete property';
      toast.error(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setPagination(prev => ({ ...prev, page: 1 }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({
      type: '',
      status: '',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      bathrooms: '',
      area: '',
      location: '',
      amenities: []
    });
    setPagination(prev => ({ ...prev, page: 1 }));
  }, []);

  const setPage = useCallback((page) => {
    setPagination(prev => ({ ...prev, page }));
  }, []);

  const setLimit = useCallback((limit) => {
    setPagination(prev => ({ ...prev, limit, page: 1 }));
  }, []);

  const value = {
    properties,
    featuredProperties,
    property,
    favorites,
    loading,
    pagination,
    filters,
    fetchProperties,
    fetchFeaturedProperties,
    fetchPropertyById,
    fetchFavorites,
    toggleFavorite,
    createProperty,
    updateProperty,
    deleteProperty,
    updateFilters,
    clearFilters,
    setPage,
    setLimit,
    setPagination
  };

  return (
    <PropertyContext.Provider value={value}>
      {children}
    </PropertyContext.Provider>
  );
};