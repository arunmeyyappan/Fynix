import { createContext, useContext, useEffect, useState } from 'react';
import { api } from './api';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('fynix_token')) return setReady(true);
    api('/auth/me').then(setUser).catch(() => {}).finally(() => setReady(true));
  }, []);

  const finish = ({ token, user }) => { localStorage.setItem('fynix_token', token); setUser(user); };
  const value = {
    user, ready,
    login: (b) => api('/auth/login', { method: 'POST', body: b }).then(finish),
    register: (b) => api('/auth/register', { method: 'POST', body: b }).then(finish),
    google: (credential) => api('/auth/google', { method: 'POST', body: { credential } }).then(finish),
    setCurrency: (currency) => api('/auth/me', { method: 'PATCH', body: { currency } }).then(setUser),
    logout: () => { localStorage.removeItem('fynix_token'); setUser(null); },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
