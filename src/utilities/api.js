import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

const api = axios.create({ baseURL: BASE_URL });

export const uploadFile = (file) => {
  const form = new FormData();
  form.append('file', file);
  return api.post('/upload/', form);
};

export const categorizeTransactions = (transactions) =>
  api.post('/categorize/', { transactions });

export const getInsights = (transactions) =>
  api.post('/insights/', { transactions });

export default api;
