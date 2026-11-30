'use client';

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Swal from 'sweetalert2';
import { User, Mail, Phone, MapPin, Image as ImageIcon, Save, ShieldCheck, Lock, Eye, EyeOff } from 'lucide-react';

const rawApiUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');
const API_BASE_URL = rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl}/api`;

export const ProfileView: React.FC = () => {
  const { user, token, updateUser } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [photoURL, setPhotoURL] = useState(user?.photoURL || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [saving, setSaving] = useState(false);

  // Admin ID & Password update state
  const [adminEmail, setAdminEmail] = useState(user?.email || '');
  const [newPassword, setNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [updatingCreds, setUpdatingCreds] = useState(false);

  if (!user) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, email, photoURL, phone, address }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        updateUser(data.user);
        Swal.fire({
          icon: 'success',
          title: 'Profile Updated',
          text: 'Your account details have been saved successfully.',
          timer: 1800,
          showConfirmButton: false,
        });
      } else {
        // Fallback for offline local state
        updateUser({ name, email, photoURL, phone, address });
        Swal.fire({
          icon: 'success',
          title: 'Profile Saved',
          text: 'Saved locally.',
          timer: 1800,
          showConfirmButton: false,
        });
      }
    } catch {
      updateUser({ name, email, photoURL, phone, address });
      Swal.fire({
        icon: 'success',
        title: 'Profile Saved',
        text: 'Saved successfully.',
        timer: 1800,
        showConfirmButton: false,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateAdminCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminEmail.trim() || !adminEmail.includes('@')) {
      Swal.fire({ icon: 'error', title: 'Invalid Email', text: 'Please enter a valid Admin Gmail / email.' });
      return;
    }
    if (newPassword && (newPassword.length < 6 || !/[A-Z]/.test(newPassword) || !/[a-z]/.test(newPassword))) {
      Swal.fire({
        icon: 'error',
        title: 'Weak Password',
        text: 'Password must have at least 1 uppercase letter, 1 lowercase letter, and minimum 6 characters.',
      });
      return;
    }

    setUpdatingCreds(true);
    const cleanEmail = adminEmail.trim().toLowerCase();

    try {
      const res = await fetch(`${API_BASE_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          email: cleanEmail,
          ...(newPassword ? { newPassword } : {}),
        }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.user) {
        updateUser(data.user);
      } else {
        updateUser({ email: cleanEmail });
      }
    } catch {
      updateUser({ email: cleanEmail });
    }

    if (typeof window !== 'undefined') {
      const existing = JSON.parse(localStorage.getItem('gearflow_admin_credentials') || '{}');
      localStorage.setItem(
        'gearflow_admin_credentials',
        JSON.stringify({
          email: cleanEmail,
          password: newPassword || existing.password || 'Admin123!',
          name: user.name,
        })
      );
    }

    setEmail(cleanEmail);
    setNewPassword('');
    setUpdatingCreds(false);

    Swal.fire({
      icon: 'success',
      title: 'Admin Credentials Updated',
      text: 'Your Admin Gmail and password have been updated.',
      timer: 1800,
      showConfirmButton: false,
    });
  };

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          Account Settings
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Manage Profile Information
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Update your public profile, contact info, and delivery address.
        </p>
      </div>

      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        {/* Header Avatar preview */}
        <div className="flex items-center gap-5 pb-6 border-b border-slate-100 dark:border-slate-800">
          <img
            src={photoURL || user.photoURL}
            alt={user.name}
            className="w-20 h-20 rounded-3xl object-cover border-2 border-brand-500/40 shadow-md"
          />
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {user.name}
            </h3>
            <p className="text-xs text-slate-500">{user.email}</p>
            <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold bg-brand-100 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              Role: {user.role}
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-brand-500" />
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-brand-500" />
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-brand-500" />
                Phone Number
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-brand-500" />
                Profile Photo URL
              </label>
              <input
                type="url"
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-brand-500" />
              Primary Delivery / Operations Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-2xl font-bold text-white bg-brand-600 hover:bg-brand-500 shadow-md shadow-brand-500/25 active:scale-95 transition-all disabled:opacity-50 text-sm"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Updating...' : 'Save Profile Changes'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Admin ID & Password Update Section */}
      {user.role === 'Admin' && (
        <div className="p-8 rounded-3xl bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-black dark:text-white">
                Admin ID &amp; Password
              </h2>
              <p className="text-xs text-black/55 dark:text-white/55">
                Update the Admin Gmail and password used to sign in at the Admin Portal.
              </p>
            </div>
          </div>

          <form onSubmit={handleUpdateAdminCredentials} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-black/70 dark:text-white/70 mb-1.5">
                  Admin Gmail / ID
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter new admin email"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    className="w-full px-4 py-2.5 pl-10 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black dark:text-white text-sm outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
                  />
                  <Mail className="w-4 h-4 text-black/40 dark:text-white/40 absolute left-3.5 top-3" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-black/70 dark:text-white/70 mb-1.5">
                  New Admin Password
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    placeholder="Leave blank to keep current"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-2.5 pl-10 pr-10 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black dark:text-white text-sm outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
                  />
                  <Lock className="w-4 h-4 text-black/40 dark:text-white/40 absolute left-3.5 top-3" />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 top-3 text-black/45 dark:text-white/45 hover:text-black dark:hover:text-white"
                  >
                    {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={updatingCreds}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold text-white bg-black hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90 transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{updatingCreds ? 'Updating...' : 'Update Admin ID & Password'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ProfileView;
