'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, UserRole } from '../types';
import { signIn, signOut, useSession } from 'next-auth/react';
import { useNavigate } from 'react-router-dom';

interface AuthContextType {
  user: User | null;
  login: (role: UserRole) => void; 
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const sessionResult = useSession();
  const session = sessionResult?.data;
  const status = sessionResult?.status;
  
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (session?.user) {
      // Map NextAuth session user to App User type
      const sessionUser = session.user as any;
      
      const mappedUser: User = {
        id: sessionUser.id,
        firstName: sessionUser.name?.split(' ')[0] || '',
        lastName: sessionUser.name?.split(' ')[1] || '',
        email: sessionUser.email || '',
        // Map API roles to App Enums. Default to INDIVIDUAL if not found.
        role: (sessionUser.role || '').toUpperCase() === 'BUSINESS' ? UserRole.BUSINESS : UserRole.INDIVIDUAL,
        companyName: session.accountInfo?.name,
        isVerified: session.isVerified
      };
      
      setUser(mappedUser);
    } else {
      setUser(null);
    }
  }, [session]);

  const login = async (role: UserRole) => {
    await signIn("credentials", { 
        redirect: false,
    });
  };

  const logout = async () => {
    await signOut({ redirect: false });
    navigate('/auth');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      isLoading: status === 'loading' || status === undefined 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};