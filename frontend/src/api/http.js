import axios from 'axios';

// All backend requests use this single Axios client.
// The API host comes from .env, so local and deployed URLs can differ safely.
const http = axios.create({
  baseURL: (import.meta.env.VITE_API_BASE_URL || 'https://wallet-app-yt81.onrender.com').replace(/\/$/, ''),
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

// Attach the JWT to every protected request automatically.
http.interceptors.request.use((config) => {
  const token = localStorage.getItem('mm_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Keep backend error messages available to the pages for helpful toast messages.
http.interceptors.response.use(
  (response) => response,
  (error) => {
    // Spring answers 403 for an expired token, so check the JWT expiry as well.
    const token = localStorage.getItem('mm_token');
    let expired = false;
    try { expired = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).exp * 1000 < Date.now(); } catch { /* not a readable JWT */ }
    if (error.response?.status === 401 || expired) {
      localStorage.removeItem('mm_token');
      localStorage.removeItem('mm_user');
      window.dispatchEvent(new Event('mm:unauthorized'));
    }
    return Promise.reject(error);
  },
);

export function errorMessage(error, fallback = 'Something went wrong. Please try again.') {
  const body = error?.response?.data;
  if (typeof body === 'string' && body.trim()) return body;
  return body?.message || body?.error || error?.message || fallback;
}

export default http;
