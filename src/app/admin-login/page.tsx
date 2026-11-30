'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  ShieldCheck,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Check,
  X,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import Swal from 'sweetalert2';

export default function AdminLoginPage() {
  const router = useRouter();
  const { user, adminLogin, adminRegister } = useAuth();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // If already logged in as Admin, redirect straight to Admin Analytics
  useEffect(() => {
    if (user?.role === 'Admin') {
      router.push('/dashboard/admin/analytics');
    }
  }, [user, router]);

  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasMinLength = password.length >= 6;
  const isPasswordValid = hasUpperCase && hasLowerCase && hasMinLength;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === 'register' && !isPasswordValid) {
      Swal.fire({
        icon: 'error',
        title: 'Password Requirements Not Met',
        text: 'Password must include at least 1 uppercase letter, 1 lowercase letter, and be at least 6 characters long.',
      });
      return;
    }

    setSubmitting(true);
    const result =
      mode === 'login'
        ? await adminLogin(email, password)
        : await adminRegister(name, email, password);
    setSubmitting(false);

    if (result.success) {
      router.push('/dashboard/admin/analytics');
    }
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#F2F0F1]/70 dark:bg-[#0A0A0A]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-md w-full space-y-6"
      >
        {/* Brand & Admin Header */}
        <div className="text-center space-y-2.5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Restricted Access</span>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-black dark:text-white">
            Admin Portal
          </h1>
          <p className="text-xs sm:text-sm text-black/60 dark:text-white/60">
            {mode === 'login'
              ? 'Sign in with your Admin Gmail and password.'
              : 'Create a new Administrator account with your Gmail and password.'}
          </p>
        </div>

        {/* Admin Form Card */}
        <div className="p-6 sm:p-8 rounded-[24px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 space-y-5 shadow-sm">
          {/* Sign In / Register Admin Switcher */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E]">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2 rounded-full text-xs font-semibold transition-colors ${
                mode === 'login'
                  ? 'bg-black text-white dark:bg-white dark:text-black'
                  : 'text-black/65 dark:text-white/65 hover:text-black dark:hover:text-white'
              }`}
            >
              Admin Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`py-2 rounded-full text-xs font-semibold transition-colors ${
                mode === 'register'
                  ? 'bg-black text-white dark:bg-white dark:text-black'
                  : 'text-black/65 dark:text-white/65 hover:text-black dark:hover:text-white'
              }`}
            >
              Register as Admin
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold text-black/70 dark:text-white/70 mb-1.5">
                  Admin Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Enter admin name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 pl-11 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black dark:text-white text-sm outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
                  />
                  <User className="w-4 h-4 text-black/40 dark:text-white/40 absolute left-4 top-3.5" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-black/70 dark:text-white/70 mb-1.5">
                Admin Gmail / Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter admin email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 pl-11 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black dark:text-white text-sm outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
                />
                <Mail className="w-4 h-4 text-black/40 dark:text-white/40 absolute left-4 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-black/70 dark:text-white/70 mb-1.5">
                Admin Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pl-11 pr-11 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black dark:text-white text-sm outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
                />
                <Lock className="w-4 h-4 text-black/40 dark:text-white/40 absolute left-4 top-3.5" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-4 top-3.5 text-black/45 dark:text-white/45 hover:text-black dark:hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {mode === 'register' && (
                <div className="mt-2.5 p-3.5 rounded-[16px] bg-[#F2F0F1] dark:bg-[#1C1C1E] space-y-1.5 text-[11px]">
                  <div
                    className={`flex items-center gap-1.5 ${
                      hasUpperCase ? 'text-emerald-600 font-bold' : 'text-black/45 dark:text-white/45'
                    }`}
                  >
                    {hasUpperCase ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                    <span>At least 1 uppercase letter (A-Z)</span>
                  </div>
                  <div
                    className={`flex items-center gap-1.5 ${
                      hasLowerCase ? 'text-emerald-600 font-bold' : 'text-black/45 dark:text-white/45'
                    }`}
                  >
                    {hasLowerCase ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                    <span>At least 1 lowercase letter (a-z)</span>
                  </div>
                  <div
                    className={`flex items-center gap-1.5 ${
                      hasMinLength ? 'text-emerald-600 font-bold' : 'text-black/45 dark:text-white/45'
                    }`}
                  >
                    {hasMinLength ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                    <span>Minimum 6 characters length</span>
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-full text-sm font-semibold text-white bg-black hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <span>
                {submitting
                  ? mode === 'login'
                    ? 'Verifying Admin...'
                    : 'Creating Admin Account...'
                  : mode === 'login'
                  ? 'Sign In to Admin Dashboard'
                  : 'Register & Open Admin Dashboard'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-3 border-t border-black/10 dark:border-white/10 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Customer / Owner Login</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
