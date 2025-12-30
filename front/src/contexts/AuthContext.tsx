import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '../services/api';

// 1. Define the Shape of the Context
interface AuthContextType {
  user: any;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  signup: (userData: any) => Promise<any>;
  verifyEmail: (email: string, code: string) => Promise<{ success: boolean; message?: string }>;
  resendCode: (email: string) => Promise<any>;
  logout: () => void;
  googleLogin: (token: string) => Promise<{ success: boolean; message?: string }>;
  isAuthenticated: boolean;
}

// 2. Initialize with the type
const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const googleLogin = async (token: string) => {
    try {
      const response = await api.googleAuth(token);
      if (response.success) {
        setUser(response.data.user);
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  };
  
  useEffect(() => {
    const checkAuth = async () => {
      const token = api.getToken();
      if (token) {
        try {
          const response = await api.getProfile();
          if (response.success) {
            setUser(response.data.user);
          }
        } catch (error) {
          api.removeToken();
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await api.login(email, password);
      if (response.success) {
        setUser(response.data.user);
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  };

  const signup = async (userData: any) => {
    try {
      const response = await api.signup(userData);
      return response;
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  };

  const verifyEmail = async (email: string, code: string) => {
    try {
      const response = await api.verifyEmail(email, code);
      if (response.success) {
        setUser(response.data.user);
        // Token is already saved in api.verifyEmail
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  };

  const resendCode = async (email: string) => {
    try {
      const response = await api.resendVerificationCode(email);
      return response;
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  };

  const logout = () => {
    api.logout();
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        verifyEmail,
        resendCode,
        logout,
        googleLogin,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}