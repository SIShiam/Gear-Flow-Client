'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import {
  Wrench,
  BarChart3,
  Package,
  PlusCircle,
  Clock,
  Heart,
  Users,
  CheckSquare,
  User,
  LogOut,
  ShieldCheck,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';

export const DashboardSidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!user) return null;

  // Navigation items by role
  const customerLinks = [
    { label: 'My Rentals', href: '/dashboard/rentals', icon: Clock },
    { label: 'Saved Favorites', href: '/dashboard/favorites', icon: Heart },
    { label: 'My Profile', href: '/dashboard/profile', icon: User },
  ];

  const ownerLinks = [
    { label: 'Performance Analytics', href: '/dashboard/owner/analytics', icon: BarChart3 },
    { label: 'Add Equipment', href: '/dashboard/owner/add-equipment', icon: PlusCircle },
    { label: 'My Equipment Fleet', href: '/dashboard/owner/my-equipment', icon: Package },
    { label: 'Equipment Rentals', href: '/dashboard/owner/rentals', icon: Clock },
    { label: 'My Profile', href: '/dashboard/owner/profile', icon: User },
  ];

  const adminLinks = [
    { label: 'Platform Analytics', href: '/dashboard/admin/analytics', icon: BarChart3 },
    { label: 'Manage All Users', href: '/dashboard/admin/users', icon: Users },
    { label: 'Review Equipment', href: '/dashboard/admin/equipment', icon: CheckSquare },
    { label: 'All Platform Rentals', href: '/dashboard/admin/rentals', icon: Clock },
    { label: 'My Profile', href: '/dashboard/admin/profile', icon: User },
  ];

  const navLinks =
    user.role === 'Admin'
      ? adminLinks
      : user.role === 'Owner'
      ? ownerLinks
      : customerLinks;

  return (
    <aside className="w-full lg:w-72 bg-white dark:bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between p-4 lg:p-5 lg:min-h-[calc(100vh-5rem)] shrink-0">
      <div>
        {/* Mobile Compact Header + Toggle */}
        <div className="flex items-center justify-between lg:hidden">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={user.photoURL}
              alt={user.name}
              className="w-10 h-10 rounded-xl object-cover border-2 border-brand-500/40 shrink-0"
            />
            <div className="min-w-0">
              <h4 className="font-bold text-slate-900 dark:text-white text-sm truncate">
                {user.name}
              </h4>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300">
                <ShieldCheck className="w-3 h-3" />
                {user.role} Dashboard
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle Dashboard Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>

        {/* Desktop User Badge Profile Summary */}
        <div className="hidden lg:flex p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 mb-6 items-center gap-3">
          <img
            src={user.photoURL}
            alt={user.name}
            className="w-12 h-12 rounded-2xl object-cover border-2 border-brand-500/40"
          />
          <div className="overflow-hidden">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm truncate">
              {user.name}
            </h4>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300">
              <ShieldCheck className="w-3 h-3" />
              {user.role}
            </span>
          </div>
        </div>

        {/* Links Navigation */}
        <div className={`${mobileOpen ? 'block mt-4 pt-4 border-t border-black/[0.06] dark:border-white/[0.06]' : 'hidden'} lg:block space-y-1`}>
          <span className="px-3 text-xs font-medium text-[#737373] dark:text-[#85858b] mb-2 block">
            {user.role} dashboard
          </span>

          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-black/[0.06] dark:bg-white/[0.08] text-[#171717] dark:text-[#ededed]'
                    : 'text-[#525252] dark:text-[#a1a1a6] hover:bg-black/[0.03] dark:hover:bg-white/[0.04] hover:text-[#171717] dark:hover:text-[#ededed]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
                  <span>{item.label}</span>
                </div>
                {isActive && <ChevronRight className="w-3.5 h-3.5 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Quick Return & Logout */}
      <div className={`${mobileOpen ? 'block mt-4' : 'hidden'} lg:block pt-4 lg:pt-6 border-t border-slate-200 dark:border-slate-800 space-y-2`}>
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Wrench className="w-4 h-4 text-brand-500" />
          <span>Back to Marketplace</span>
        </Link>
        <button
          onClick={() => {
            setMobileOpen(false);
            logout();
          }}
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
