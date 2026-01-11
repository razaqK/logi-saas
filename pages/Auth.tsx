import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, CheckCircle2, Phone, ArrowLeft, Mail, Lock } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { UserRole } from '../types';

interface AuthProps {
  onLogin: (role: UserRole) => void;
}

type AuthView = 'login' | 'register' | 'forgot_password';

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [view, setView] = useState<AuthView>('login');
  const [role, setRole] = useState<UserRole>(UserRole.INDIVIDUAL);
  const [isLoading, setIsLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (view === 'forgot_password') {
      // Simulate password reset email
      setTimeout(() => {
        setResetSent(true);
        setIsLoading(false);
      }, 1500);
      return;
    }

    // Simulate Login/Register API call
    setTimeout(() => {
      onLogin(role);
      navigate('/');
      setIsLoading(false);
    }, 1000);
  };

  const renderHeader = () => {
    if (view === 'forgot_password') {
      return (
        <>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Reset password
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Enter your email and we'll send you a reset link.
          </p>
        </>
      );
    }
    return (
      <>
        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
          {view === 'login' ? 'Sign in to your account' : 'Create your account'}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          {view === 'login' ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setView(view === 'login' ? 'register' : 'login')}
            className="font-medium text-blue-600 hover:text-blue-500"
          >
            {view === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center text-blue-600">
          <Package size={48} strokeWidth={2} />
        </div>
        {renderHeader()}
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          
          {/* RESET PASSWORD SUCCESS STATE */}
          {view === 'forgot_password' && resetSent ? (
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Check your email</h3>
              <p className="mt-2 text-sm text-gray-500">
                We have sent a password reset link to your email address.
              </p>
              <div className="mt-6">
                <Button 
                  className="w-full" 
                  onClick={() => {
                    setResetSent(false);
                    setView('login');
                  }}
                >
                  Back to Sign in
                </Button>
              </div>
            </div>
          ) : (
            /* MAIN FORM (LOGIN / REGISTER / FORGOT PASSWORD) */
            <form className="space-y-6" onSubmit={handleSubmit}>
              
              {/* REGISTRATION FIELDS */}
              {view === 'register' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="First Name" placeholder="John" required />
                    <Input label="Last Name" placeholder="Doe" required />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setRole(UserRole.INDIVIDUAL)}
                        className={`flex flex-col items-center justify-center p-3 border rounded-lg transition-all ${
                          role === UserRole.INDIVIDUAL 
                            ? 'border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500' 
                            : 'border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <span className="font-medium text-sm">Individual</span>
                        <span className="text-xs text-gray-500 mt-1">Personal shipping</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole(UserRole.BUSINESS)}
                        className={`flex flex-col items-center justify-center p-3 border rounded-lg transition-all ${
                          role === UserRole.BUSINESS 
                            ? 'border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500' 
                            : 'border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <span className="font-medium text-sm">Business</span>
                        <span className="text-xs text-gray-500 mt-1">Commercial tools</span>
                      </button>
                    </div>
                  </div>
                  
                  <Input 
                    label="Phone Number" 
                    type="tel" 
                    icon={<Phone size={16} />}
                    placeholder="+1 (555) 000-0000"
                    required 
                  />
                </>
              )}

              {/* COMMON FIELDS */}
              <Input 
                label="Email address" 
                type="email" 
                autoComplete="email" 
                icon={view === 'forgot_password' ? <Mail size={16} /> : undefined}
                required 
                placeholder="you@example.com"
              />

              {view !== 'forgot_password' && (
                <div>
                   <Input 
                    label="Password" 
                    type="password" 
                    autoComplete={view === 'login' ? "current-password" : "new-password"}
                    required 
                  />
                  {view === 'login' && (
                    <div className="flex items-center justify-end mt-1">
                      <button 
                        type="button"
                        onClick={() => setView('forgot_password')}
                        className="text-sm font-medium text-blue-600 hover:text-blue-500"
                      >
                        Forgot password?
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div>
                <Button type="submit" className="w-full" isLoading={isLoading}>
                  {view === 'login' ? 'Sign in' : view === 'register' ? 'Create account' : 'Send Reset Link'}
                </Button>
              </div>

              {view === 'forgot_password' && (
                <div className="text-center">
                   <button 
                    type="button" 
                    onClick={() => setView('login')}
                    className="flex items-center justify-center gap-2 text-sm text-gray-600 hover:text-gray-900 mx-auto"
                   >
                     <ArrowLeft size={16} /> Back to sign in
                   </button>
                </div>
              )}
            </form>
          )}

          {view === 'register' && (
             <div className="mt-6">
                <div className="rounded-md bg-green-50 p-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="h-5 w-5 text-green-400" aria-hidden="true" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-green-800">Email verification required</h3>
                      <div className="mt-2 text-sm text-green-700">
                        <p>We'll send a verification link to your email after registration.</p>
                      </div>
                    </div>
                  </div>
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};