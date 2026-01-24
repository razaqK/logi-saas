'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { useNavigate } from 'react-router-dom';

interface AuthContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // In a real app, check session/cookie here
    setIsLoading(false);
  }, []);

  const login = (role: UserRole) => {
    const newUser = {
      id: '123',
      firstName: 'Alex',
      lastName: 'Morgan',
      email: 'alex@example.com',
      role: role,
      companyName: role === UserRole.BUSINESS ? 'Morgan Logistics' : undefined,
      isVerified: role === UserRole.BUSINESS
    };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
    navigate('/auth');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};