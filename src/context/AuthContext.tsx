import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { User } from '@/types/api';
import {
  clearStoredToken,
  getStoredToken,
  setStoredToken,
} from '@/services/api';

interface AuthContextValue {
  user: User | null;
  access_token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  setUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const AUTH_STORAGE_KEY = 'bidquest_user';

function getStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

function setStoredUser(user: User | null): void {
  if (user) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(null);
  const [access_token, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const login = useCallback((newUser: User, token: string) => {
    setStoredToken(token);
    setStoredUser(newUser);
    setUserState(newUser);
    setAccessToken(token);
  }, []);

  const logout = useCallback(() => {
    clearStoredToken();
    setStoredUser(null);
    setUserState(null);
    setAccessToken(null);
  }, []);

  useEffect(() => {
    const token = getStoredToken();
    const storedUser = getStoredUser();
    if (token && storedUser) {
      setUserState(storedUser);
      setAccessToken(token);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const handleLogout = () => logout();
    window.addEventListener('auth:logout', handleLogout);
    return () => window.removeEventListener('auth:logout', handleLogout);
  }, [logout]);

  const setUser = useCallback((newUser: User | null) => {
    setUserState(newUser);
    setStoredUser(newUser);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      access_token,
      isAuthenticated: !!user && !!access_token,
      isLoading,
      login,
      logout,
      setUser,
    }),
    [user, access_token, isLoading, login, logout, setUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
