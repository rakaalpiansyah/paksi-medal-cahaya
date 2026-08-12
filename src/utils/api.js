import axios from 'axios';

// Membaca URL dari file .env (jika ada), kalau tidak ada akan fallback ke '/api' (proxy lokal)
export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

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
