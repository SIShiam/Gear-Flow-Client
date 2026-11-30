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
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const { user, adminLogin } = useAuth();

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const result = await adminLogin(email, password);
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
            Authorized platform administrators only. Sign in with your Admin Gmail and password.
          </p>
        </div>

        {/* Admin Sign In Card */}
        <div className="p-6 sm:p-8 rounded-[24px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 space-y-5 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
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
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-full text-sm font-semibold text-white bg-black hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <span>{submitting ? 'Verifying Admin...' : 'Sign In to Admin Dashboard'}</span>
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
