import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authApi } from '../api/authApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('uts_user') || 'null');
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('uts_access_token')));

  useEffect(() => {
    let active = true;
    const token = localStorage.getItem('uts_access_token');
    if (!token) {
      setLoading(false);
      return () => { active = false; };
    }
    authApi.me()
      .then((result) => {
        if (!active) return;
        const currentUser = result.user || result;
        setUser(currentUser);
        localStorage.setItem('uts_user', JSON.stringify(currentUser));
      })
      .catch(() => {
        if (!active) return;
        localStorage.removeItem('uts_access_token');
        localStorage.removeItem('uts_user');
        setUser(null);
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const value = useMemo(() => ({
    user,
    loading,
    isAuthenticated: Boolean(user && localStorage.getItem('uts_access_token')),
    isAdmin: user?.role === 'admin',
    async login(credentials) {
      const result = await authApi.login(credentials);
      if (!result?.token || !result?.user) throw new Error('Respons login backend belum berisi token dan user.');
      localStorage.setItem('uts_access_token', result.token);
      localStorage.setItem('uts_user', JSON.stringify(result.user));
      setUser(result.user);
      return result.user;
    },
    async register(payload) {
      return authApi.register(payload);
    },
    logout() {
      localStorage.removeItem('uts_access_token');
      localStorage.removeItem('uts_user');
      setUser(null);
    },
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth harus digunakan di dalam AuthProvider');
  return context;
}
