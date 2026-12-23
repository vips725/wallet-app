import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authApi } from '../api/services';

const AuthContext = createContext(null);

function extractToken(response) {
  if (typeof response === 'string') return response;
  return response?.token ?? response?.jwt ?? response?.accessToken ?? response?.access_token ?? response?.jwtToken ?? null;
}

function extractUser(response) {
  return response?.profile ?? response?.user ?? response?.profileDTO ?? response?.data?.profile ?? response?.data?.user ?? null;
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('mm_token'));
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mm_user') || 'null'); }
    catch { return null; }
  });

  const login = async (email, password) => {
    const response = await authApi.login({ email, password });
    const jwt = extractToken(response);
    if (!jwt) {
      throw new Error('The login response did not contain a JWT. Check the token field in your backend login response.');
    }
    const profile = extractUser(response) || { email };
    localStorage.setItem('mm_token', jwt);
    localStorage.setItem('mm_user', JSON.stringify(profile));
    setToken(jwt);
    setUser(profile);
    return response;
  };

  const register = async (fullName, email, password) => {
    // These names follow the Profile registration DTO convention in this project.
    return authApi.register({ fullName, email, password });
  };

  const logout = () => {
    localStorage.removeItem('mm_token');
    localStorage.removeItem('mm_user');
    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    const handleUnauthorized = () => logout();
    window.addEventListener('mm:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('mm:unauthorized', handleUnauthorized);
  }, []);

  const value = useMemo(() => ({ token, user, isAuthenticated: Boolean(token), login, register, logout }), [token, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
