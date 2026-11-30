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
    <aside className="w-full lg:w-72 bg-white dark:bg-[#111111] border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 flex flex-col p-4 lg:p-6 lg:sticky lg:top-20 lg:h-[calc(100vh-5rem)] lg:overflow-y-auto shrink-0">
      <div>
        {/* Mobile Compact Header + Toggle */}
        <div className="flex items-center justify-between lg:hidden">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={user.photoURL}
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover border border-black/15 dark:border-white/15 shrink-0"
            />
            <div className="min-w-0">
              <h4 className="font-bold text-black dark:text-white text-sm truncate">
                {user.name}
              </h4>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F0F0F0] dark:bg-white/10 text-black dark:text-white">
                <ShieldCheck className="w-3 h-3" />
                {user.role}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/15 dark:border-white/15 text-xs font-semibold text-black dark:text-white hover:bg-[#F0F0F0] dark:hover:bg-white/10 transition-colors"
            aria-label="Toggle Dashboard Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>

        {/* Desktop User Badge Profile Summary */}
        <div
          className={`hidden lg:flex p-4 rounded-[20px] mb-6 items-center gap-3 ${
            user.role === 'Admin'
              ? 'bg-indigo-950 text-white'
              : user.role === 'Owner'
              ? 'bg-emerald-950 text-white'
              : 'bg-[#F2F0F1] dark:bg-[#1C1C1E]'
          }`}
        >
          <img
            src={user.photoURL}
            alt={user.name}
            className="w-12 h-12 rounded-full object-cover border border-white/20 shrink-0"
          />
          <div className="overflow-hidden">
            <h4
              className={`font-bold text-sm truncate ${
                user.role === 'Admin' || user.role === 'Owner'
                  ? 'text-white'
                  : 'text-black dark:text-white'
              }`}
            >
              {user.name}
            </h4>
            <span
              className={`mt-1 inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                user.role === 'Admin'
                  ? 'bg-indigo-500/30 text-indigo-200'
                  : user.role === 'Owner'
                  ? 'bg-emerald-500/30 text-emerald-200'
                  : 'bg-black text-white dark:bg-white dark:text-black'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              {user.role === 'Admin' ? 'Platform Admin' : user.role === 'Owner' ? 'Fleet Owner' : 'Customer'}
            </span>
          </div>
        </div>

        {/* Links Navigation */}
        <div className={`${mobileOpen ? 'block mt-4 pt-4 border-t border-black/10 dark:border-white/10' : 'hidden'} lg:block space-y-1.5`}>
          <span className="px-3 text-[11px] font-semibold uppercase tracking-wider text-black/45 dark:text-white/45 mb-2 block">
            {user.role} Dashboard
          </span>

          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-black text-white dark:bg-white dark:text-black font-semibold'
                    : 'text-black/70 dark:text-white/70 hover:bg-[#F0F0F0] dark:hover:bg-white/10 hover:text-black dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>{item.label}</span>
                </div>
                {isActive && <ChevronRight className="w-3.5 h-3.5" />}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Quick Return & Logout */}
      <div className={`${mobileOpen ? 'block mt-4' : 'hidden'} lg:block mt-4 lg:mt-8 pt-4 lg:pt-5 border-t border-black/10 dark:border-white/10 space-y-1.5`}>
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs font-semibold text-black/70 dark:text-white/70 hover:bg-[#F0F0F0] dark:hover:bg-white/10 transition-colors"
        >
          <Wrench className="w-4 h-4" />
          <span>Back to Marketplace</span>
        </Link>
        <button
          onClick={() => {
            setMobileOpen(false);
            logout();
          }}
          className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
