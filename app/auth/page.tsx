'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Package, CheckCircle2, Phone, ArrowLeft, Mail, Lock } from 'lucide-react';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { signIn } from 'next-auth/react';

type AuthView = 'login' | 'register' | 'forgot_password';

export default function AuthPage() {
  const router = useRouter();
  const [view, setView] = useState<AuthView>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  
  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
        // Register Logic would go here (Call API to register user)
        // For now, simulate or redirect to login
        setIsLoading(false);
        alert("Registration endpoint not fully implemented in this demo. Please use Login.");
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
                    <Input label="First Name" placeholder="John" required />
                    <Input label="Last Name" placeholder="Doe" required />
                  </div>
                  <Input label="Phone Number" type="tel" icon={<Phone size={16} />} placeholder="+1 (555) 000-0000" required />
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
