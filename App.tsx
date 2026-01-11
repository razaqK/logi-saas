import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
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
import { User, UserRole } from './types';

// Protected Route Component
interface ProtectedRouteProps {
  children?: React.ReactNode;
  user: User | null;
  businessOnly?: boolean;
}

const ProtectedRoute = ({ 
  children, 
  user, 
  businessOnly = false 
}: ProtectedRouteProps) => {
  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  if (businessOnly && user.role !== UserRole.BUSINESS) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (role: UserRole) => {
    setUser({
      id: '123',
      firstName: 'Alex',
      lastName: 'Morgan',
      email: 'alex@example.com',
      role: role,
      companyName: role === UserRole.BUSINESS ? 'Morgan Logistics' : undefined,
      isVerified: role === UserRole.BUSINESS
    });
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleUpgrade = () => {
    if (user) {
      setUser({ ...user, role: UserRole.BUSINESS, companyName: 'My New Company' });
    }
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/auth" element={!user ? <Auth onLogin={handleLogin} /> : <Navigate to="/" />} />
        
        <Route path="/*" element={
          <ProtectedRoute user={user}>
            <Layout user={user!} onLogout={handleLogout}>
              <Routes>
                <Route path="/" element={<Dashboard user={user!} />} />
                <Route path="/shipments" element={<Shipments />} />
                <Route path="/tracking/:id" element={<TrackingDetails />} />
                <Route path="/compare-rates" element={<CompareRates />} />
                
                {/* Booking Routes */}
                <Route path="/book/standard" element={<Booking type="standard" />} />
                <Route path="/book/quick" element={<Booking type="quick" />} />
                
                {/* Business Only Routes */}
                <Route path="/orders" element={
                  <ProtectedRoute user={user} businessOnly>
                    <Orders />
                  </ProtectedRoute>
                } />
                <Route path="/orders/new" element={
                  <ProtectedRoute user={user} businessOnly>
                    <CreateOrder />
                  </ProtectedRoute>
                } />
                <Route path="/inventory" element={
                  <ProtectedRoute user={user} businessOnly>
                    <Inventory />
                  </ProtectedRoute>
                } />
                <Route path="/analytics" element={
                  <ProtectedRoute user={user} businessOnly>
                    <Analytics />
                  </ProtectedRoute>
                } />

                {/* Settings */}
                <Route path="/settings" element={<Settings user={user!} onUpgrade={handleUpgrade} />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        } />
      </Routes>
    </HashRouter>
  );
};

export default App;