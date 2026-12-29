import api from './api';

const authService = {
  login: (email, password) => {
    return api.post('/auth/login', { email, password });
  },

  register: (userData) => {
    return api.post('/auth/register', userData);
  },

  getProfile: () => {
    return api.get('/auth/profile');
  },

  updateProfile: (profileData) => {
    return api.put('/auth/profile', profileData);
  },

  changePassword: (passwordData) => {
    return api.put('/auth/change-password', passwordData);
  },

  forgotPassword: (email) => {
    // Backend mein yeh route nahi hai, isliye comment karein ya remove karein
    // return api.post('/auth/forgot-password', { email });
    throw new Error('Forgot password endpoint not implemented');
  },

  resetPassword: (token, password) => {
    // Backend mein yeh route nahi hai, isliye comment karein ya remove karein
    // return api.post(`/auth/reset-password/${token}`, { password });
    throw new Error('Reset password endpoint not implemented');
  },

  verifyEmail: (token) => {
    // Backend mein yeh route nahi hai, isliye comment karein ya remove karein
    // return api.post(`/auth/verify-email/${token}`);
    throw new Error('Verify email endpoint not implemented');
  },

  resendVerification: (email) => {
    // Backend mein yeh route nahi hai, isliye comment karein ya remove karein
    // return api.post('/auth/resend-verification', { email });
    throw new Error('Resend verification endpoint not implemented');
  },

  // Optional: Add logout if needed
  logout: () => {
    return api.post('/auth/logout');
  }
};

export default authService;