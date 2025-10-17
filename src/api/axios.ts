import axios from 'axios';

const API_KEY = import.meta.env.VITE_REQRES_API_KEY;

export const api = axios.create({
  baseURL: 'https://reqres.in/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    ...(API_KEY && { 'x-api-key': API_KEY }),
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.data?.error === 'Missing API key') {
      console.error('Missing API key. Check .env file');
    }
    return Promise.reject(error);
  }
);

