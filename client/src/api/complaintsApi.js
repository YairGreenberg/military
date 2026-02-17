// client/src/api/complaintsApi.js
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Create an axios instance
const api = axios.create({
  baseURL: API_URL,
});

// Interceptor to attach the token to protected requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const complaintsApi = {
  // Public: Submit a new complaint
  submit: async (complaintData) => {
    const response = await api.post('/complaints', complaintData);
    return response.data;
  },

  // Admin: Login to get token
  login: async (password) => {
    const response = await api.post('/admin/login', { password });
    return response.data;
  },

  // Protected: Get all complaints
  fetchAll: async () => {
    const response = await api.get('/complaints');
    return response.data;
  }
};