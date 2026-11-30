'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, UserRole } from '../types';
import Swal from 'sweetalert2';

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  register: (name: string, email: string, password: string, photoURL?: string, role?: string) => Promise<{ success: boolean; message?: string }>;
  loginWithGoogle: (demoName?: string, demoEmail?: string) => Promise<{ success: boolean; message?: string }>;
  quickDemoLogin: (role: 'Customer' | 'Owner') => Promise<void>;
  logout: () => void;
  updateUser: (updatedData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const showAuthToast = (icon: 'success' | 'error' | 'info', title: string, text?: string, timer = 2200) => {
  const isDark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
  Swal.fire({
    toast: true,
    position: 'top-end',
    icon,
    title,
    text,
    showConfirmButton: false,
    timer,
    timerProgressBar: true,
    background: isDark ? '#19191b' : '#ffffff',
    color: isDark ? '#ededed' : '#171717',
    customClass: {
      popup: 'rounded-xl border border-black/10 dark:border-white/10 shadow-lg',
    },
  });
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Restore session from localStorage on initial load
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedToken = localStorage.getItem('gearflow_token');
        const storedUser = localStorage.getItem('gearflow_user');

        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));

          // Optionally revalidate session with server in background
          try {
            const res = await fetch(`${API_BASE_URL}/auth/me`, {
              headers: { Authorization: `Bearer ${storedToken}` },
            });
            if (res.ok) {
              const data = await res.json();
              if (data.user) {
                setUser(data.user);
                localStorage.setItem('gearflow_user', JSON.stringify(data.user));
              }
            }
          } catch {
            // Keep storedUser if offline or backend cold start
          }
        }
      } catch (err) {
        console.error('Auth initialization error:', err);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Login failed');
      }

      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('gearflow_token', data.token);
      localStorage.setItem('gearflow_user', JSON.stringify(data.user));

      showAuthToast('success', 'Signed in', `${data.user.name} (${data.user.role})`, 2000);

      return { success: true };
    } catch (error: any) {
      showAuthToast('error', 'Login Error', error.message || 'Invalid email or password', 3000);
      return { success: false, message: error.message };
    }
  };

  const register = async (name: string, email: string, password: string, photoURL?: string, role: string = 'Customer') => {
    try {
      // Password validation: must have uppercase, lowercase, length >= 6
      if (password.length < 6 || !/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
        throw new Error('Password must have at least 1 uppercase letter, 1 lowercase letter, and minimum 6 characters.');
      }

      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, photoURL, role }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Registration failed');
      }

      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('gearflow_token', data.token);
      localStorage.setItem('gearflow_user', JSON.stringify(data.user));

      showAuthToast('success', 'Account Created', `Welcome to GearFlow, ${data.user.name}`, 2500);

      return { success: true };
    } catch (error: any) {
      showAuthToast('error', 'Registration Error', error.message || 'Failed to register account', 3000);
      return { success: false, message: error.message };
    }
  };

  const loginWithGoogle = async (demoName?: string, demoEmail?: string) => {
    try {
      const email = demoEmail || 'google.user@gearflow.com';
      const name = demoName || 'Google Renter';
      const photoURL = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80';

      const res = await fetch(`${API_BASE_URL}/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, photoURL }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Google login failed');
      }

      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('gearflow_token', data.token);
      localStorage.setItem('gearflow_user', JSON.stringify(data.user));

      showAuthToast('success', 'Google Sign-In Successful', `${data.user.name} (${data.user.role})`, 2000);

      return { success: true };
    } catch {
      // Local fallback for Google OAuth demo
      const googleUser: User = {
        id: 'u-google-' + Date.now(),
        name: demoName || 'Google User',
        email: demoEmail || 'google.user@gearflow.com',
        role: 'Customer', // Default role is Customer
        photoURL: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
        phone: '+1 (555) 012-3344',
        address: 'San Jose, CA',
      };
      const mockToken = 'mock_jwt_google_' + Date.now();
      setToken(mockToken);
      setUser(googleUser);
      localStorage.setItem('gearflow_token', mockToken);
      localStorage.setItem('gearflow_user', JSON.stringify(googleUser));

      showAuthToast('success', 'Google Sign-In Successful', 'Signed in as Customer', 2000);

      return { success: true };
    }
  };

  const quickDemoLogin = async (role: 'Customer' | 'Owner') => {
    if (role === 'Owner') {
      await login('owner@gearflow.com', 'Owner123!');
    } else {
      await login('customer@gearflow.com', 'Customer123!');
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('gearflow_token');
    localStorage.removeItem('gearflow_user');
    showAuthToast('info', 'Signed out', 'You have been safely signed out.', 1500);
  };

  const updateUser = (updatedData: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updatedData };
    setUser(updated);
    localStorage.setItem('gearflow_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        loginWithGoogle,
        quickDemoLogin,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
