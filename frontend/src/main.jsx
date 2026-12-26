import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
        <Toaster position="top-right" toastOptions={{ duration: 3200, style: { background: '#001e2b', color: '#ffffff', border: '1px solid rgba(255,255,255,.12)', borderRadius: 10, fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 600, boxShadow: '0 16px 40px -12px rgba(0,30,43,.45)' } }} />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
