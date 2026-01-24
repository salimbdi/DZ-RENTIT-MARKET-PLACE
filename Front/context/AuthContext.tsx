'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User } from '@/types/user';
import { authAPI, userAPI } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
  }) => Promise<{ success: boolean; requiresVerification?: boolean; message?: string }>;
  logout: () => void;
  verifyEmail: (email: string, code: string) => Promise<boolean>;
  resendVerification: (email: string) => Promise<boolean>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Define the User type to match backend
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  profilePicture?: string;
  averageRating: number;
  totalRatings: number;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  role: string;
}

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      // Check for existing token in localStorage on app load
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');

      if (storedToken) {
        setToken(storedToken);
        
        // Try to get fresh user data from the server to ensure role is up-to-date
        try {
          const response = await userAPI.getProfile();
          if (response.success && response.data?.user) {
            const freshUser = response.data.user;
            setUser(freshUser);
            localStorage.setItem('user', JSON.stringify(freshUser));
          } else if (storedUser) {
            // Fallback to stored user if API fails
            setUser(JSON.parse(storedUser));
          }
        } catch (error) {
          console.error('Failed to fetch fresh user data:', error);
          // Fallback to stored user data
          if (storedUser) {
            try {
              setUser(JSON.parse(storedUser));
            } catch (parseError) {
              console.error('Failed to parse user data from localStorage:', parseError);
              // Clear invalid data
              localStorage.removeItem('token');
              localStorage.removeItem('user');
            }
          }
        }
      }

      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await authAPI.login({ email, password });

      if (response.success && response.data) {
        const { token, user: userData } = response.data;

        // Store token in localStorage
        localStorage.setItem('token', token);
        setToken(token);

        // Store user data
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      throw new Error(error.response?.data?.message || error.message || 'Login failed');
    }
  };

  const signup = async (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
  }) => {
    try {
      const response = await authAPI.signup(userData);

      if (response.success) {
        return { success: true, message: response.message };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error: any) {
      console.error('Signup error:', error);
      return {
        success: false,
        message: error.response?.data?.message || error.message || 'Signup failed'
      };
    }
  };

  const verifyEmail = async (email: string, code: string) => {
    try {
      const response = await authAPI.verifyEmail({ email, code });

      if (response.success && response.data) {
        const { token, user: userData } = response.data;

        // Store token in localStorage
        localStorage.setItem('token', token);
        setToken(token);

        // Store user data
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);

        return true;
      } else {
        throw new Error(response.message || 'Email verification failed');
      }
    } catch (error: any) {
      console.error('Email verification error:', error);
      throw new Error(error.response?.data?.message || error.message || 'Email verification failed');
    }
  };

  const resendVerification = async (email: string) => {
    try {
      const response = await authAPI.resendVerification(email);
      return response.success;
    } catch (error: any) {
      console.error('Resend verification error:', error);
      return false;
    }
  };

  const logout = () => {
    // Clear stored data
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    setToken(null);
    setUser(null);
  };

  const refreshUser = async () => {
    try {
      if (!token) return;

      const response = await userAPI.getProfile();
      if (response.success && response.data.user) {
        setUser(response.data.user);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
    } catch (error) {
      console.error('Failed to refresh user:', error);
      // If refresh fails, user might be logged out
      logout();
    }
  };

  const value = {
    user,
    token,
    isAuthenticated: !!token && user !== null,
    isLoading,
    login,
    signup,
    logout,
    verifyEmail,
    resendVerification,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};