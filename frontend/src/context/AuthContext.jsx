import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({
    token: localStorage.getItem('token') || '',
    role: localStorage.getItem('role') || '',
    userId: localStorage.getItem('userId') || '',
    firstName: localStorage.getItem('firstName') || ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (auth.token) localStorage.setItem('token', auth.token);
    else localStorage.removeItem('token');

    if (auth.role) localStorage.setItem('role', auth.role);
    else localStorage.removeItem('role');

    if (auth.userId) localStorage.setItem('userId', String(auth.userId));
    else localStorage.removeItem('userId');

    if (auth.firstName) localStorage.setItem('firstName', auth.firstName);
    else localStorage.removeItem('firstName');
  }, [auth]);

  const login = (payload) => {
    setAuth({
      token: payload.token || '',
      role: payload.role || '',
      userId: payload.userId || '',
      firstName: payload.firstName || ''
    });
  };

  const logout = () => {
    setAuth({ token: '', role: '', userId: '', firstName: '' });
    navigate('/');
  };

  const value = useMemo(() => ({ auth, login, logout, isAuthed: Boolean(auth.token) }), [auth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
