import axios from 'axios';

// Saat build (production) API langsung berada di root (''), saat lokal pakai proxy ('/api')
export const API_BASE_URL = import.meta.env.PROD ? '' : '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Interceptor untuk menambahkan JWT Token ke setiap request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('paksi_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
