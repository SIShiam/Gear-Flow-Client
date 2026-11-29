'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Wrench, Mail, Lock, LogIn, Shield, User, Briefcase, Crown, ArrowRight } from 'lucide-react';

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

  const handleQuickDemo = async (role: 'Customer' | 'Owner' | 'Admin') => {
    setSubmitting(true);
    await quickDemoLogin(role);
    setSubmitting(false);
    router.push(redirectPath);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#171717] dark:bg-[#ededed] flex items-center justify-center text-white dark:text-[#171717]">
              <Wrench className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <span className="text-[17px] font-semibold text-[#171717] dark:text-[#ededed]">
              GearFlow
            </span>
          </Link>
          <h2 className="text-2xl font-medium text-[#171717] dark:text-[#ededed] tracking-tight">
            Sign in to your account
          </h2>
          <p className="text-xs text-[#737373] dark:text-[#85858b]">
            Access your bookings, favorites, or equipment fleet dashboard
          </p>
        </div>

        {/* Form Container */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#19191b] border border-black/[0.08] dark:border-white/[0.08] space-y-5">
          {/* Quick Demo Login Bar for Examiner */}
          <div className="p-3 rounded-xl bg-[#f4f4f5] dark:bg-[#232325] border border-black/[0.06] dark:border-white/[0.06] text-center space-y-2">
            <span className="text-xs font-medium text-[#525252] dark:text-[#a1a1a6] block">
              Quick demo login
            </span>
            <div className="grid grid-cols-3 gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => handleQuickDemo('Admin')}
                className="py-1.5 px-2 rounded-lg bg-white dark:bg-[#19191b] text-[#171717] dark:text-[#ededed] font-medium border border-black/[0.08] dark:border-white/[0.08] hover:bg-black/[0.03] dark:hover:bg-white/[0.05] transition-colors flex items-center justify-center gap-1.5"
              >
                <Crown className="w-3.5 h-3.5 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
                <span>Admin</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('Owner')}
                className="py-1.5 px-2 rounded-lg bg-white dark:bg-[#19191b] text-[#171717] dark:text-[#ededed] font-medium border border-black/[0.08] dark:border-white/[0.08] hover:bg-black/[0.03] dark:hover:bg-white/[0.05] transition-colors flex items-center justify-center gap-1.5"
              >
                <Briefcase className="w-3.5 h-3.5 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
                <span>Owner</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('Customer')}
                className="py-1.5 px-2 rounded-lg bg-white dark:bg-[#19191b] text-[#171717] dark:text-[#ededed] font-medium border border-black/[0.08] dark:border-white/[0.08] hover:bg-black/[0.03] dark:hover:bg-white/[0.05] transition-colors flex items-center justify-center gap-1.5"
              >
                <User className="w-3.5 h-3.5 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
                <span>Customer</span>
              </button>
            </div>
          </div>

          {/* Email / Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6] mb-1">
                Email address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 pl-10 rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#f4f4f5] dark:bg-[#232325] text-[#171717] dark:text-[#ededed] text-sm outline-none focus:ring-2 focus:ring-amber-500/40"
                />
                <Mail className="w-4 h-4 text-[#737373] dark:text-[#85858b] absolute left-3.5 top-3" strokeWidth={1.5} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6] mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 pl-10 rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#f4f4f5] dark:bg-[#232325] text-[#171717] dark:text-[#ededed] text-sm outline-none focus:ring-2 focus:ring-amber-500/40"
                />
                <Lock className="w-4 h-4 text-[#737373] dark:text-[#85858b] absolute left-3.5 top-3" strokeWidth={1.5} />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-lg text-sm font-medium text-white bg-[#171717] hover:bg-[#262626] dark:bg-[#ededed] dark:text-[#171717] dark:hover:bg-white transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" strokeWidth={1.5} />
              <span>{submitting ? 'Signing in' : 'Sign in with email'}</span>
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="border-t border-slate-200 dark:border-slate-800 w-full" />
            <span className="bg-white dark:bg-slate-900 px-3 text-xs text-slate-400 uppercase font-semibold">
              Or Continue With
            </span>
            <div className="border-t border-slate-200 dark:border-slate-800 w-full" />
          </div>

          {/* Google Login Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={submitting}
            className="w-full py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-750 font-semibold text-sm flex items-center justify-center gap-3 transition-colors shadow-sm"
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
          <div className="pt-2 text-center text-xs text-slate-500">
            Don't have an account yet?{' '}
            <Link
              href="/register"
              className="font-bold text-brand-600 dark:text-brand-400 hover:underline"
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
