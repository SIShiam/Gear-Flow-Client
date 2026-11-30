'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { uploadImageToImgBB } from '../../utils/imgbb';
import {
  Mail,
  Lock,
  User,
  Image as ImageIcon,
  Upload,
  Check,
  X,
  UserPlus,
  Building,
  Eye,
  EyeOff,
} from 'lucide-react';
import Swal from 'sweetalert2';

export default function RegisterPage() {
  const router = useRouter();
  const { register, loginWithGoogle } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'Customer' | 'Owner'>('Customer');
  const [submitting, setSubmitting] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const url = await uploadImageToImgBB(file);
      setPhotoURL(url);
      Swal.fire({ icon: 'success', title: 'Photo Uploaded', timer: 1500, showConfirmButton: false });
    } catch (err: any) {
      Swal.fire({ icon: 'info', title: 'Upload Notice', text: err.message });
    } finally {
      setUploadingPhoto(false);
    }
  };

  // Live password validation checklist
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasMinLength = password.length >= 6;
  const isPasswordValid = hasUpperCase && hasLowerCase && hasMinLength;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isPasswordValid) {
      Swal.fire({
        icon: 'error',
        title: 'Password Requirements Not Met',
        text: 'Password must include at least 1 uppercase letter, 1 lowercase letter, and be at least 6 characters long.',
      });
      return;
    }

    setSubmitting(true);
    const result = await register(
      name,
      email,
      password,
      photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
      role
    );
    setSubmitting(false);

    if (result.success) {
      router.push(role === 'Owner' ? '/dashboard/owner/analytics' : '/dashboard/rentals');
    }
  };

  const handleGoogleLogin = async () => {
    setSubmitting(true);
    const result = await loginWithGoogle(name || undefined, email || undefined, role);
    setSubmitting(false);
    if (result.success) {
      router.push(role === 'Owner' ? '/dashboard/owner/analytics' : '/dashboard/rentals');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#F2F0F1]/60 dark:bg-[#0A0A0A]">
      <div className="max-w-md w-full space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-block">
            <span className="font-display font-black text-3xl tracking-tighter uppercase text-black dark:text-white">
              GEARFLOW
            </span>
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-black dark:text-white">
            Create Account
          </h1>
          <p className="text-xs sm:text-sm text-black/60 dark:text-white/60">
            Join the marketplace as a customer or equipment owner
          </p>
        </div>

        {/* Form Container */}
        <div className="p-6 sm:p-8 rounded-[24px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 space-y-5 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Account Role Selector */}
            <div>
              <label className="block text-xs font-semibold text-black/70 dark:text-white/70 mb-2">
                I Want To Register As:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('Customer')}
                  className={`py-2.5 px-3 rounded-full text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                    role === 'Customer'
                      ? 'bg-black text-white dark:bg-white dark:text-black'
                      : 'bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black/70 dark:text-white/70 hover:bg-black/10 dark:hover:bg-white/10'
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Customer</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('Owner')}
                  className={`py-2.5 px-3 rounded-full text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                    role === 'Owner'
                      ? 'bg-black text-white dark:bg-white dark:text-black'
                      : 'bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black/70 dark:text-white/70 hover:bg-black/10 dark:hover:bg-white/10'
                  }`}
                >
                  <Building className="w-3.5 h-3.5" />
                  <span>Equipment Owner</span>
                </button>
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-xs font-semibold text-black/70 dark:text-white/70 mb-1.5">
                Full Name or Company Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 pl-11 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black dark:text-white text-sm outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
                />
                <User className="w-4 h-4 text-black/40 dark:text-white/40 absolute left-4 top-3.5" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-black/70 dark:text-white/70 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 pl-11 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black dark:text-white text-sm outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
                />
                <Mail className="w-4 h-4 text-black/40 dark:text-white/40 absolute left-4 top-3.5" />
              </div>
            </div>

            {/* Photo URL (Direct Link or ImgBB) */}
            <div>
              <label className="block text-xs font-semibold text-black/70 dark:text-white/70 mb-1.5">
                Profile Photo (Link or ImgBB Upload)
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <input
                    type="url"
                    placeholder="Paste image URL or upload"
                    value={photoURL}
                    onChange={(e) => setPhotoURL(e.target.value)}
                    className="w-full px-4 py-3 pl-11 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black dark:text-white text-sm outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
                  />
                  <ImageIcon className="w-4 h-4 text-black/40 dark:text-white/40 absolute left-4 top-3.5" />
                </div>
                <label className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-[#1C1C1E] text-xs font-semibold text-black dark:text-white hover:bg-[#F0F0F0] dark:hover:bg-white/10 cursor-pointer transition-colors shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploadingPhoto ? 'Uploading...' : 'ImgBB'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    disabled={uploadingPhoto}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-black/70 dark:text-white/70 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Create a password"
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

              {/* Password Validation Live Indicator Checklist */}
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
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-full text-sm font-semibold text-white bg-black hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              <span>{submitting ? 'Creating account...' : 'Create Account'}</span>
            </button>
          </form>

          {/* Google Button */}
          <div className="pt-1">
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
              <span>
                {role === 'Owner'
                  ? 'Register Via Google (Equipment Owner)'
                  : 'Register via Google (Customer)'}
              </span>
            </button>
          </div>

          {/* Link to Login */}
          <div className="pt-1 text-center text-xs text-black/60 dark:text-white/60">
            Already have an account?{' '}
            <Link
              href="/login"
              className="font-bold text-black dark:text-white underline"
            >
              Sign In here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
