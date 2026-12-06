import { createContext, useContext, useState, type ReactNode } from 'react';
import { api, clearAuth } from './api';

interface Me { username: string; is_staff: boolean }
interface AuthCtx { authed: boolean; isOwner: boolean; user: Me | null; login: (u: string, p: string) => Promise<void>; logout: () => void }
const Ctx = createContext<AuthCtx>(null!);
export const useAuth = () => useContext(Ctx);

const stored = (): Me | null => { try { return JSON.parse(localStorage.getItem('me') ?? 'null'); } catch { return null; } };

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Me | null>(localStorage.getItem('access') ? stored() : null);
  const login = async (username: string, password: string) => {
    const { data } = await api.post('/token/', { username, password });
    const me = { username: data.username, is_staff: data.is_staff };
    localStorage.setItem('access', data.access);
    localStorage.setItem('refresh', data.refresh);
    localStorage.setItem('me', JSON.stringify(me));
    setUser(me);
  };
  const logout = () => { clearAuth(); setUser(null); };
  return <Ctx.Provider value={{ authed: !!user, isOwner: !!user?.is_staff, user, login, logout }}>{children}</Ctx.Provider>;
}
