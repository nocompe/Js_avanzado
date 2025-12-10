import { createContext, useContext, useState, useEffect } from 'react';
import type { User, AuthState } from '../types/auth.types';

interface AuthContextType extends AuthState {
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (username: string, email: string, password: string, fullName: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setAuthState({
          user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
      } catch (error) {
        localStorage.removeItem('user');
        setAuthState(prev => ({ ...prev, isLoading: false }));
      }
    } else {
      setAuthState(prev => ({ ...prev, isLoading: false }));
    }
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      // Simulación de login (en producción conectar con API real)
      if (username && password.length >= 4) {
        const user: User = {
          id: Date.now().toString(),
          username,
          email: `${username}@example.com`,
          fullName: username.charAt(0).toUpperCase() + username.slice(1),
          role: 'student',
          createdAt: new Date(),
        };

        localStorage.setItem('user', JSON.stringify(user));
        setAuthState({
          user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
        return true;
      }
      
      setAuthState(prev => ({
        ...prev,
        error: 'Credenciales inválidas',
      }));
      return false;
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        error: 'Error al iniciar sesión',
      }));
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
    });
  };

  const register = async (
    username: string,
    email: string,
    _password: string,
    fullName: string
  ): Promise<boolean> => {
    try {
      const user: User = {
        id: Date.now().toString(),
        username,
        email,
        fullName,
        role: 'student',
        createdAt: new Date(),
      };

      localStorage.setItem('user', JSON.stringify(user));
      setAuthState({
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
      return true;
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        error: 'Error al registrar usuario',
      }));
      return false;
    }
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
