'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Package, CheckCircle2, Phone, ArrowLeft, Mail, Lock, Building2, User } from 'lucide-react';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { signIn } from 'next-auth/react';
import { registerUser } from '../../services/api/user.service';

type AuthView = 'login' | 'register' | 'forgot_password';

export default function AuthPage() {
  const router = useRouter();
  const [view, setView] = useState<AuthView>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  
  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [accountType, setAccountType] = useState<'individual' | 'business'>('individual');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (view === 'forgot_password') {
      // Call API for reset password if needed
      setTimeout(() => {
        setResetSent(true);
        setIsLoading(false);
      }, 1500);
      return;
    }

    if (view === 'login') {
      const res = await signIn('credentials', {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        setError('Invalid credentials');
        setIsLoading(false);
      } else {
        router.push('/');
      }
    } else {
        // Register Logic
        try {
          await registerUser({
            email,
            password,
            firstName,
            lastName,
            phoneNumber: phone,
            accountType: accountType,
            businessName: accountType === 'business' ? businessName : undefined
          });

          // Auto login after successful registration
          const res = await signIn('credentials', {
            redirect: false,
            email,
            password,
          });

          if (res?.error) {
             setView('login');
             setError('Registration successful. Please sign in.');
             setIsLoading(false);
          } else {
             router.push('/');
          }
        } catch (err: any) {
           console.error(err);
           setError(err.response?.data?.message || 'Registration failed. Please try again.');
           setIsLoading(false);
        }
    }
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
            <form className="space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded">
                  {error}
                </div>
              )}
              
              {view === 'register' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setAccountType('individual')}
                      className={`flex flex-col items-center justify-center p-3 border rounded-lg transition-all ${
                        accountType === 'individual' 
                          ? 'border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500' 
                          : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                      }`}
                    >
                      <User size={20} className="mb-2" />
                      <span className="font-medium text-sm">Individual</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAccountType('business')}
                      className={`flex flex-col items-center justify-center p-3 border rounded-lg transition-all ${
                        accountType === 'business' 
                          ? 'border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500' 
                          : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                      }`}
                    >
                      <Building2 size={20} className="mb-2" />
                      <span className="font-medium text-sm">Business</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Input 
                      label="First Name" 
                      placeholder="John" 
                      required 
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                    <Input 
                      label="Last Name" 
                      placeholder="Doe" 
                      required 
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                  
                  {accountType === 'business' && (
                    <Input 
                      label="Business Name" 
                      placeholder="Acme Logistics Inc." 
                      required 
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      icon={<Building2 size={16} />}
                    />
                  )}

                  <Input 
                    label="Phone Number" 
                    type="tel" 
                    icon={<Phone size={16} />} 
                    placeholder="+1 (555) 000-0000" 
                    required 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </>
              )}
              
              <Input 
                label="Email address" 
                type="email" 
                autoComplete="email" 
                icon={view === 'forgot_password' ? <Mail size={16} /> : undefined}
                required 
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              {view !== 'forgot_password' && (
                <div>
                   <Input 
                    label="Password" 
                    type="password" 
                    autoComplete={view === 'login' ? "current-password" : "new-password"}
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  {view === 'login' && (
                    <div className="flex items-center justify-end mt-1">
                      <button type="button" onClick={() => setView('forgot_password')} className="text-sm font-medium text-blue-600 hover:text-blue-500">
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
                   <button type="button" onClick={() => setView('login')} className="flex items-center justify-center gap-2 text-sm text-gray-600 hover:text-gray-900 mx-auto">
                     <ArrowLeft size={16} /> Back to sign in
                   </button>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
