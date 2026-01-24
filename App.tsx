
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SessionProvider } from 'next-auth/react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/Layout';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { Shipments } from './pages/Shipments';
import { CompareRates } from './pages/CompareRates';
import { Booking } from './pages/Booking';
import { Orders } from './pages/Orders';
import { CreateOrder } from './pages/CreateOrder';
import { Inventory } from './pages/Inventory';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';
import { TrackingDetails } from './pages/TrackingDetails';
import { UserRole } from './types';

// Protected Route Component
interface ProtectedRouteProps {
  // Fix: Marking children as optional resolves TypeScript errors when the compiler fails to infer children from JSX structure.
  children?: React.ReactNode;
  businessOnly?: boolean;
}

const ProtectedRoute = ({ children, businessOnly = false }: ProtectedRouteProps) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (businessOnly && user.role !== UserRole.BUSINESS) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <Routes>
      <Route path="/auth" element={!user ? <Auth /> : <Navigate to="/" />} />
      
      <Route path="/*" element={
        <ProtectedRoute>
          <Layout user={user!} onLogout={logout}>
            <Routes>
              <Route path="/" element={<Dashboard user={user!} />} />
              <Route path="/shipments" element={<Shipments />} />
              <Route path="/tracking/:id" element={<TrackingDetails />} />
              <Route path="/compare-rates" element={<CompareRates />} />
              
              <Route path="/book/standard" element={<Booking type="standard" />} />
              <Route path="/book/quick" element={<Booking type="quick" />} />
              
              <Route path="/orders" element={
                <ProtectedRoute businessOnly>
                  <Orders />
                </ProtectedRoute>
              } />
              <Route path="/orders/new" element={
                <ProtectedRoute businessOnly>
                  <CreateOrder />
                </ProtectedRoute>
              } />
              <Route path="/inventory" element={
                <ProtectedRoute businessOnly>
                  <Inventory />
                </ProtectedRoute>
              } />
              <Route path="/analytics" element={
                <ProtectedRoute businessOnly>
                  <Analytics />
                </ProtectedRoute>
              } />

              <Route path="/settings" element={<Settings user={user!} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </ProtectedRoute>
      } />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <SessionProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </SessionProvider>
    </HashRouter>
  );
};

export default App;
