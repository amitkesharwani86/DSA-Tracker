import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const problemsAPI = {
  getAll: () => api.get('/problems'),
  getById: (id) => api.get(`/problems/${id}`),
};

export const progressAPI = {
  getMyProgress: () => api.get('/progress'),
  updateProgress: (problemId, data) => api.post(`/progress/${problemId}`, data),
  getStats: () => api.get('/progress/stats'),
};

export default api;
