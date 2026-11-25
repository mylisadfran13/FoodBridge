import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { authApi, type RegisterPayload, type TokenResponse } from '../../shared/api/auth';
import { tokenStorage } from '../../shared/lib/tokenStorage';
import type { User } from '../../entities/user/types';
import { api } from '../../shared/api/client';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const { data } = await api.post<{ access_token: string }>('/auth/refresh');
        tokenStorage.setAccess(data.access_token);

        const me = await authApi.me();
        setUser(me);
      } catch {
        tokenStorage.clear();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    bootstrap();
  }, []);

  useEffect(() => {
    const onLogout = () => setUser(null);
    window.addEventListener('auth:logout', onLogout);
    return () => window.removeEventListener('auth:logout', onLogout);
  }, []);

  const applyTokens = async (data: TokenResponse) => {
    tokenStorage.setAccess(data.access_token);
    const me = await authApi.me();
    setUser(me);
  };

  const login = async (email: string, password: string) => {
    const data = await authApi.login(email, password);
    await applyTokens(data);
  };

  const register = async (data: RegisterPayload) => {
    const tokens = await authApi.register(data);
    await applyTokens(tokens);
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
    } finally {
      tokenStorage.clear();
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}