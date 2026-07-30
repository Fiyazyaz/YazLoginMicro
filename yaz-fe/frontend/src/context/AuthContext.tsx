import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { UserResponse } from '../types/User';

const SESSION_STORAGE_KEY = 'yaz.currentUser';

interface AuthContextValue {
  user: UserResponse | null;
  login: (user: UserResponse) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserResponse | null>(() => {
    // Restore the session on refresh; cleared automatically when the tab closes.
    const stored = sessionStorage.getItem(SESSION_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as UserResponse) : null;
  });

  useEffect(() => {
    if (user) {
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
    } else {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }, [user]);

  const login = (loggedInUser: UserResponse) => setUser(loggedInUser);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
