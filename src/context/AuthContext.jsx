import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import authService from '../services/authService';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Check token validity on mount
  useEffect(() => {
    const checkAuth = async () => {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        try {
          // Decode token to check expiry
          const decoded = jwtDecode(storedToken);
          if (decoded.exp * 1000 > Date.now()) {
            setToken(storedToken);
            setIsAuthenticated(true);
            // Fetch user profile
            await loadUser();
          } else {
            logout();
          }
        } catch (error) {
          console.error('Token validation error:', error);
          logout();
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const loadUser = useCallback(async () => {
    try {
      const response = await authService.getProfile();
      // Backend se response: { success: true, message: '...', data: { user } }
      setUser(response.data.data?.user || response.data.user);
    } catch (error) {
      console.error('Failed to load user:', error);
      logout();
    }
  }, []);

 const login = async (email, password, rememberMe = false) => {
  try {
    console.log('Attempting login with:', { email, password, typeofEmail: typeof email });
    
    // Check if email exists and is a string
    if (!email || typeof email !== 'string') {
      toast.error('Valid email is required');
      return false;
    }
    
    // Trim and validate email
    const trimmedEmail = String(email).trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      toast.error('Please enter a valid email address');
      return false;
    }
    
    // Check if password exists and is a string
    if (!password || typeof password !== 'string') {
      toast.error('Password is required');
      return false;
    }
    
    const trimmedPassword = String(password).trim();
    if (!trimmedPassword || trimmedPassword.length === 0) {
      toast.error('Password is required');
      return false;
    }

    const response = await authService.login(trimmedEmail, trimmedPassword);
    console.log('Login response:', response.data);
    
    // Backend response structure:
    // { success: true, message: '...', data: { user, token } }
    const responseData = response.data;
    
    if (!responseData.success) {
      toast.error(responseData.message || 'Login failed');
      return false;
    }

    // Extract token and user - check both possible structures
    const token = responseData.data?.token || responseData.token;
    const user = responseData.data?.user || responseData.user;
    
    if (!token || !user) {
      console.error('Missing token or user in response:', responseData);
      toast.error('Invalid server response');
      return false;
    }

    localStorage.setItem('token', token);
    if (rememberMe) {
      localStorage.setItem('rememberMe', 'true');
    }
    
    setToken(token);
    setUser(user);
    setIsAuthenticated(true);
    
    toast.success('Login successful!');
    
    // Redirect based on role
    if (user.role === 'admin') {
      navigate('/admin/dashboard');
    } else if (user.role === 'rk') {
      navigate('/rk-dashboard');
    } else {
      navigate('/buyer/dashboard');
    }
    
    return true;
  } catch (error) {
    console.error('Login error:', error);
    
    // Detailed error message
    const errorMessage = error.response?.data?.message || 
                        error.response?.data?.error ||
                        error.message ||
                        'Login failed. Please check your credentials.';
    toast.error(errorMessage);
    
    // Specific error handling
    if (error.response?.status === 401) {
      toast.error('Invalid email or password');
    } else if (error.response?.status === 403) {
      toast.error('Account is not active. Please contact support.');
    }
    
    return false;
  }
};
 const register = async (userData) => {
  try {
    console.log('Registering user:', userData);
    
    // Validate required fields with proper type checking
    if (!userData || typeof userData !== 'object') {
      toast.error('Invalid registration data');
      return false;
    }
    
    // Convert all values to strings and trim
    const name = String(userData.name || '').trim();
    const email = String(userData.email || '').trim();
    const password = String(userData.password || '').trim();
    const confirmPassword = String(userData.confirmPassword || '').trim();
    const phone = String(userData.phone || '').trim();
    const userType = String(userData.userType || 'buyer');
    
    if (!name || !email || !password || !confirmPassword || !phone) {
      toast.error('All fields are required');
      return false;
    }
    
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return false;
    }
    
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return false;
    }
    
    if (!email.includes('@')) {
      toast.error('Please enter a valid email address');
      return false;
    }

    // Prepare data for backend
    const registrationData = {
      name,
      email,
      password,
      phone,
      role: userType // 'buyer' or 'rk'
    };

    const response = await authService.register(registrationData);
    console.log('Register response:', response.data);
    
    const responseData = response.data;
    
    if (!responseData.success) {
      toast.error(responseData.message || 'Registration failed');
      return false;
    }

    toast.success('Registration successful! Please login.');
    navigate('/login');
    return true;
  } catch (error) {
    console.error('Registration error:', error);
    
    const errorMessage = error.response?.data?.message || 
                        error.response?.data?.error ||
                        'Registration failed. Please try again.';
    toast.error(errorMessage);
    
    // Specific error handling
    if (error.response?.status === 409) {
      toast.error('User already exists with this email');
    }
    
    return false;
  }
};

  const logout = async () => {
    try {
      // Optional: Call backend logout endpoint
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
      // Continue with client-side logout even if backend fails
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('rememberMe');
      setToken(null);
      setUser(null);
      setIsAuthenticated(false);
      navigate('/login');
      toast.success('Logged out successfully');
    }
  };

  const updateProfile = async (profileData) => {
    try {
      const response = await authService.updateProfile(profileData);
      const responseData = response.data;
      
      if (!responseData.success) {
        toast.error(responseData.message || 'Update failed');
        return false;
      }
      
      const updatedUser = responseData.data?.user || responseData.user;
      setUser(updatedUser);
      toast.success('Profile updated successfully');
      return true;
    } catch (error) {
      console.error('Update profile error:', error);
      const errorMessage = error.response?.data?.message || 'Update failed';
      toast.error(errorMessage);
      return false;
    }
  };

  const changePassword = async (passwordData) => {
    try {
      const response = await authService.changePassword(passwordData);
      const responseData = response.data;
      
      if (!responseData.success) {
        toast.error(responseData.message || 'Password change failed');
        return false;
      }
      
      toast.success('Password changed successfully');
      return true;
    } catch (error) {
      console.error('Change password error:', error);
      const errorMessage = error.response?.data?.message || 'Password change failed';
      toast.error(errorMessage);
      return false;
    }
  };

  const hasRole = (role) => {
    return user?.role === role;
  };

  const hasPermission = (permission) => {
    return user?.permissions?.includes(permission);
  };

  const value = {
    user,
    token,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    loadUser,
    hasRole,
    hasPermission
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};