import axios from 'axios';

// Create Axios instance
const API = axios.create({
  baseURL: '/api', // Using Vite proxy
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
