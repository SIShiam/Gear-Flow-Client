'use client';

import React from 'react';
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
} from 'lucide-react';

export const DashboardSidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const pathname = usePathname();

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
    <aside className="w-full lg:w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between p-5 min-h-[calc(100vh-5rem)]">
      <div>
        {/* User Badge Profile Summary */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 mb-6 flex items-center gap-3">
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
        <div className="space-y-1">
          <span className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 block">
            {user.role} Dashboard
          </span>

          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                  <span>{item.label}</span>
                </div>
                {isActive && <ChevronRight className="w-4 h-4 text-white/80" />}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Quick Return & Logout */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-2">
        <Link
          href="/"
          className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Wrench className="w-4 h-4 text-brand-500" />
          <span>Back to Marketplace</span>
        </Link>
        <button
          onClick={logout}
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
