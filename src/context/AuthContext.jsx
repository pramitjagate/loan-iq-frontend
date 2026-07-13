import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../utils/api';
const Ctx = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = localStorage.getItem('loaniq_token');
    if (t) authAPI.me().then(setUser).catch(() => localStorage.removeItem('loaniq_token')).finally(() => setLoading(false));
    else setLoading(false);
  }, []);
  const login = async (email, password) => {
    const { token, user } = await authAPI.login(email, password);
    localStorage.setItem('loaniq_token', token);
    setUser(user); return user;
  };
  const logout = () => { localStorage.removeItem('loaniq_token'); setUser(null); };
  return <Ctx.Provider value={{ user, login, logout, loading }}>{children}</Ctx.Provider>;
}
export const useAuth = () => useContext(Ctx);
