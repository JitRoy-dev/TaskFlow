import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Board API
export const boardAPI = {
  getBoards: () => api.get('/boards'),
  createBoard: (boardData) => api.post('/boards', boardData),
  getBoard: (id) => api.get(`/boards/${id}`),
};

// List API
export const listAPI = {
  createList: (listData) => api.post('/lists', listData),
  updateList: (id, listData) => api.put(`/lists/${id}`, listData),
};

// Card API
export const cardAPI = {
  createCard: (cardData) => api.post('/cards', cardData),
  updateCard: (id, cardData) => api.put(`/cards/${id}`, cardData),
};

// Auth API
export const authAPI = {
  register: (userData) => api.post('/users/register', userData),
  login: (userData) => api.post('/users/login', userData),
};

export default api;