import axios from 'axios';

// Create Axios instance
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api', // Uses Render backend URL in production, or Vite proxy locally
});

// Interceptor to add JWT token
API.interceptors.request.use((req) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.token) {
    req.headers.Authorization = `Bearer ${user.token}`;
  }
  return req;
}, (error) => {
  return Promise.reject(error);
});

export default API;
