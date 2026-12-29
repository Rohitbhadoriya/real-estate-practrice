// import axios from 'axios';

// const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// const api = axios.create({
//   baseURL: API_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   timeout: 10000,
// });

// // Request interceptor for adding auth token
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Response interceptor for handling errors
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response) {
//       switch (error.response.status) {
//         case 401:
//           // Auto logout if 401 response returned from api
//           localStorage.removeItem('token');
//           window.location.href = '/login';
//           break;
//         case 403:
//           window.location.href = '/unauthorized';
//           break;
//         case 404:
//           // Handle 404 errors
//           break;
//         case 500:
//           // Handle server errors
//           break;
//         default:
//           console.error('API Error:', error);
//       }
//     } else if (error.request) {
//       // Network error
//       console.error('Network Error:', error.request);
//     } else {
//       // Something else happened
//       console.error('Error:', error.message);
//     }
    
//     return Promise.reject(error);
//   }
// );

// export default api;






import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  timeout: 30000, // Increased timeout for file uploads
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // CRITICAL FIX: Don't set Content-Type for FormData
    if (config.data instanceof FormData) {
      // Browser will automatically set Content-Type with boundary
      delete config.headers['Content-Type'];
    } else {
      config.headers['Content-Type'] = 'application/json';
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 401:
          localStorage.removeItem('token');
          window.location.href = '/login';
          break;
        case 403:
          window.location.href = '/unauthorized';
          break;
        default:
          console.error('API Error:', error);
      }
    }
    return Promise.reject(error);
  }
);

export default api;