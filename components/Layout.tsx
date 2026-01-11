import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Boxes, 
  BarChart3, 
  Settings, 
  Truck, 
  LogOut,
  PlusCircle,
  Search,
  Users,
  FlaskConical,
  Menu,
  X
} from 'lucide-react';
import { UserRole, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [testMode, setTestMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isBusiness = user.role === UserRole.BUSINESS;

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Shipments', path: '/shipments', icon: <Truck size={20} /> },
    { name: 'Compare Rates', path: '/compare-rates', icon: <Search size={20} /> },
    // Business Only
    ...(isBusiness ? [
      { name: 'Orders', path: '/orders', icon: <ShoppingCart size={20} /> },
      { name: 'Inventory', path: '/inventory', icon: <Boxes size={20} /> },
      { name: 'Analytics', path: '/analytics', icon: <BarChart3 size={20} /> },
    ] : []),
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        w-64 bg-white border-r border-gray-200 fixed inset-y-0 z-50 flex flex-col
        transition-transform duration-300 ease-in-out
        md:translate-x-0 md:z-20
        ${isMobileMenuOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full'}
      `}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-100">
          <div className="flex items-center gap-2 text-blue-600">
            <Package size={28} strokeWidth={2.5} />
            <span className="text-xl font-bold tracking-tight">LogiSaaS</span>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-4">
          <button 
            onClick={() => {
              navigate('/book/quick');
              setIsMobileMenuOpen(false);
            }}
            className="w-full bg-blue-600 text-white rounded-lg py-2.5 px-4 flex items-center justify-center gap-2 font-medium hover:bg-blue-700 transition-colors shadow-sm mb-6"
          >
            <PlusCircle size={18} />
            <span>New Shipment</span>
          </button>

          {/* Test Mode Toggle for Business */}
          {isBusiness && (
            <div className="mb-6 px-2">
               <div className={`rounded-lg p-3 border transition-colors ${testMode ? 'bg-orange-50 border-orange-200' : 'bg-gray-50 border-gray-100'}`}>
                 <div className="flex items-center justify-between">
                   <div className="flex items-center gap-2">
                     <FlaskConical size={16} className={testMode ? 'text-orange-600' : 'text-gray-500'} />
                     <span className={`text-sm font-medium ${testMode ? 'text-orange-800' : 'text-gray-600'}`}>Test Mode</span>
                   </div>
                   <button 
                    onClick={() => setTestMode(!testMode)}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none ${testMode ? 'bg-orange-500' : 'bg-gray-300'}`}
                   >
                    <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${testMode ? 'translate-x-5' : 'translate-x-1'}`} />
                   </button>
                 </div>
                 {testMode && (
                   <p className="text-[10px] text-orange-600 mt-2 leading-tight">
                     You are viewing sandbox data. No real transactions will be processed.
                   </p>
                 )}
               </div>
            </div>
          )}

          <nav className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={handleNavClick}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${isActive 
                    ? 'bg-blue-50 text-blue-700' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                `}
              >
                {item.icon}
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 mb-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
              {user.firstName[0]}{user.lastName[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {isBusiness ? 'Business Account' : 'Individual'}
              </p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 px-2 py-1.5 transition-colors"
          >
            <LogOut size={16} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {testMode && (
          <div className="bg-orange-500 text-white text-xs font-bold text-center py-1 sticky top-0 z-30">
            TEST MODE ENABLED
          </div>
        )}
        <header className="h-16 bg-white border-b border-gray-200 sticky top-0 z-10 px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <button 
               onClick={() => setIsMobileMenuOpen(true)}
               className="md:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
               aria-label="Open menu"
             >
               <Menu size={24} />
             </button>
             <h1 className="text-xl font-semibold text-gray-800 capitalize">
               {location.pathname === '/' ? 'Dashboard' : location.pathname.split('/')[1].replace('-', ' ')}
             </h1>
             {testMode && <span className="hidden sm:inline-block bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded font-bold border border-orange-200">TEST DATA</span>}
          </div>
          <div className="flex items-center gap-4">
             {/* Additional header items if needed */}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};