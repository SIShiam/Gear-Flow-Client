'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Mail, Lock, LogIn, User, Briefcase } from 'lucide-react';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '/';

  const { login, loginWithGoogle, quickDemoLogin } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const result = await login(email, password);
    setSubmitting(false);

    if (result.success) {
      router.push(redirectPath);
    }
  };

  const handleGoogleLogin = async () => {
    setSubmitting(true);
    const result = await loginWithGoogle();
    setSubmitting(false);
    if (result.success) {
      router.push(redirectPath);
    }
  };

  const handleQuickDemo = async (role: 'Customer' | 'Owner') => {
    setSubmitting(true);
    await quickDemoLogin(role);
    setSubmitting(false);
    router.push(redirectPath);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#F2F0F1]/60 dark:bg-[#0A0A0A]">
      <div className="max-w-md w-full space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-block">
            <span className="font-display font-black text-3xl tracking-tighter uppercase text-black dark:text-white">
              GEARFLOW
            </span>
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-black dark:text-white">
            Sign In
          </h1>
          <p className="text-xs sm:text-sm text-black/60 dark:text-white/60">
            Access your bookings, favorites, or equipment fleet dashboard
          </p>
        </div>

        {/* Form Container */}
        <div className="p-6 sm:p-8 rounded-[24px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 space-y-5 shadow-sm">
          {/* Quick Demo Login Bar */}
          <div className="p-3.5 rounded-[16px] bg-[#F0F0F0] dark:bg-[#1C1C1E] text-center space-y-2.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-black/55 dark:text-white/55 block">
              Quick Demo Access
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleQuickDemo('Owner')}
                className="py-2 px-3 rounded-full bg-white dark:bg-[#161618] text-black dark:text-white font-semibold border border-black/10 dark:border-white/10 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors flex items-center justify-center gap-1.5"
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Owner</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('Customer')}
                className="py-2 px-3 rounded-full bg-white dark:bg-[#161618] text-black dark:text-white font-semibold border border-black/10 dark:border-white/10 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors flex items-center justify-center gap-1.5"
              >
                <User className="w-3.5 h-3.5" />
                <span>Customer</span>
              </button>
            </div>
          </div>

          {/* Email / Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-black/70 dark:text-white/70 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 pl-11 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black dark:text-white text-sm outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
                />
                <Mail className="w-4 h-4 text-black/40 dark:text-white/40 absolute left-4 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-black/70 dark:text-white/70 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pl-11 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black dark:text-white text-sm outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
                />
                <Lock className="w-4 h-4 text-black/40 dark:text-white/40 absolute left-4 top-3.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-full text-sm font-semibold text-white bg-black hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>{submitting ? 'Signing in...' : 'Sign In with Email'}</span>
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="border-t border-black/10 dark:border-white/10 w-full" />
            <span className="bg-white dark:bg-[#161618] px-3 text-[11px] text-black/45 dark:text-white/45 uppercase font-semibold whitespace-nowrap">
              Or Continue With
            </span>
            <div className="border-t border-black/10 dark:border-white/10 w-full" />
          </div>

          {/* Google Login Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={submitting}
            className="w-full py-3 px-4 rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-[#1C1C1E] text-black dark:text-white hover:bg-[#F0F0F0] dark:hover:bg-white/10 font-semibold text-sm flex items-center justify-center gap-3 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Sign In with Google</span>
          </button>

          {/* Redirect to Register */}
          <div className="pt-1 text-center text-xs text-black/60 dark:text-white/60">
            Don&apos;t have an account yet?{' '}
            <Link
              href="/register"
              className="font-bold text-black dark:text-white underline"
            >
              Register here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <LoadingSpinner size="lg" label="Loading sign in..." />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
