import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('uts_access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem('uts_access_token')) {
      // Token invalid/kedaluwarsa. AuthContext akan mengarahkan pengguna saat /auth/me gagal.
      localStorage.removeItem('uts_access_token');
      localStorage.removeItem('uts_user');
    }
    return Promise.reject(error);
  },
);

export default api;
