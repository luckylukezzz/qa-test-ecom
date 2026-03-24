import { createContext, useContext, useState, ReactNode } from 'react';
import { USERS, User } from './data';

interface AuthContextType {
  user: User | null;
  login: (emailOrUsername: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (emailOrUsername: string, password: string): boolean => {
    const found = USERS.find(
      u =>
        (u.email === emailOrUsername || u.username === emailOrUsername) &&
        u.password === password
    );
    if (found) {
      setUser(found);
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
