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
        <Toaster position="top-right" toastOptions={{ duration: 3200, style: { background: 'rgba(6,35,26,.85)', color: '#ecfdf5', border: '1px solid rgba(255,255,255,.2)', borderRadius: 16, backdropFilter: 'blur(18px)', fontFamily: 'Manrope, sans-serif', fontWeight: 600 } }} />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
