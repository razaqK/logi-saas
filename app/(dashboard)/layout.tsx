'use client';
import React, { useEffect } from 'react';
import { Layout } from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/auth');
    }
  }, [user, isLoading, navigate]);

  if (isLoading || !user) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 font-medium">Loading LogiSaaS...</p>
        </div>
    );
  }

  // Basic role protection
  const businessRoutes = ['/orders', '/inventory', '/analytics'];
  if (businessRoutes.some(route => pathname.startsWith(route)) && user.role !== 'BUSINESS') {
      navigate('/');
      return null;
  }

  return <Layout user={user} onLogout={logout}>{children}</Layout>;
}