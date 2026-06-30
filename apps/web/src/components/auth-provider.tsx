'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { clearStoredUser, getStoredUser, setStoredUser, type AuthUser } from '@/lib/auth';

type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  const login = (email: string, password: string) => {
    if (!email || !password) return false;
    const nextUser = { email, name: email.split('@')[0] };
    setUser(nextUser);
    setStoredUser(nextUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    clearStoredUser();
  };

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, logout }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
