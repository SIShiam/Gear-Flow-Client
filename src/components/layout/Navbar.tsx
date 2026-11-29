'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../common/ThemeToggle';
import {
  Wrench,
  Menu,
  X,
  User as UserIcon,
  LogOut,
  LayoutDashboard,
  ChevronDown,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  // Dynamic Dashboard route based on role
  const getDashboardHref = () => {
    if (!user) return '/login';
    if (user.role === 'Admin') return '/dashboard/admin/analytics';
    if (user.role === 'Owner') return '/dashboard/owner/analytics';
    return '/dashboard/rentals';
  };

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'All Equipment', href: '/equipment' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/[0.08] dark:border-white/[0.08] bg-[#fafafa]/95 dark:bg-[#141415]/95 backdrop-blur-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Name */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#171717] dark:bg-[#ededed] flex items-center justify-center text-white dark:text-[#171717]">
              <Wrench className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <span className="text-[17px] font-semibold tracking-tight text-[#171717] dark:text-[#ededed]">
              GearFlow
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#171717] dark:text-[#ededed] bg-black/[0.05] dark:bg-white/[0.07]'
                      : 'text-[#525252] dark:text-[#a1a1a6] hover:text-[#171717] dark:hover:text-[#ededed] hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Bar */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1 pr-2.5 rounded-lg border border-black/[0.08] dark:border-white/[0.08] hover:bg-black/[0.03] dark:hover:bg-white/[0.04] bg-white dark:bg-[#19191b] transition-colors"
                >
                  <img
                    src={user.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'}
                    alt={user.name}
                    className="w-7 h-7 rounded-md object-cover"
                  />
                  <div className="text-left text-xs">
                    <p className="font-medium text-[#171717] dark:text-[#ededed] leading-tight truncate max-w-[110px]">
                      {user.name.split(' ')[0]}
                    </p>
                    <span className="text-[11px] text-[#737373] dark:text-[#85858b]">
                      {user.role}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
                </button>

                {/* User Dropdown Menu */}
                {userDropdownOpen && (
                  <div
                    onMouseLeave={() => setUserDropdownOpen(false)}
                    className="absolute right-0 mt-2 w-60 rounded-xl surface-panel p-1.5 z-50"
                  >
                    <div className="px-3 py-2 border-b border-black/[0.06] dark:border-white/[0.06] mb-1">
                      <p className="text-sm font-medium text-[#171717] dark:text-[#ededed] truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-[#737373] dark:text-[#85858b] truncate">
                        {user.email}
                      </p>
                      <p className="mt-1 text-[11px] font-mono text-[#525252] dark:text-[#a1a1a6]">
                        {user.role}
                      </p>
                    </div>

                    <Link
                      href={getDashboardHref()}
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-[#171717] dark:text-[#ededed] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
                      Dashboard
                    </Link>

                    <Link
                      href={
                        user.role === 'Admin'
                          ? '/dashboard/admin/profile'
                          : user.role === 'Owner'
                          ? '/dashboard/owner/profile'
                          : '/dashboard/profile'
                      }
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-[#525252] dark:text-[#a1a1a6] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
                    >
                      <UserIcon className="w-4 h-4 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
                      My Profile
                    </Link>

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-[#dc2626] dark:text-[#e5484d] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors mt-0.5"
                    >
                      <LogOut className="w-4 h-4" strokeWidth={1.5} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#525252] dark:text-[#a1a1a6] hover:text-[#171717] dark:hover:text-[#ededed] transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-[#171717] hover:bg-[#262626] dark:bg-[#ededed] dark:text-[#171717] dark:hover:bg-white transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-black/[0.08] dark:border-white/[0.08] text-[#171717] dark:text-[#ededed]"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-black/[0.08] dark:border-white/[0.08] bg-[#fafafa] dark:bg-[#141415] px-4 pt-3 pb-5 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-[#525252] dark:text-[#a1a1a6] hover:text-[#171717] dark:hover:text-[#ededed] hover:bg-black/[0.04] dark:hover:bg-white/[0.05]"
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-3 mt-2 border-t border-black/[0.08] dark:border-white/[0.08]">
            {user ? (
              <div className="space-y-1.5">
                <div className="flex items-center gap-3 px-3 py-2 bg-white dark:bg-[#19191b] border border-black/[0.08] dark:border-white/[0.08] rounded-lg">
                  <img
                    src={user.photoURL}
                    alt={user.name}
                    className="w-9 h-9 rounded-md object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium text-[#171717] dark:text-[#ededed]">
                      {user.name}
                    </p>
                    <p className="text-xs text-[#737373] dark:text-[#85858b]">
                      {user.role}
                    </p>
                  </div>
                </div>

                <Link
                  href={getDashboardHref()}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-[#171717] dark:text-[#ededed] bg-black/[0.05] dark:bg-white/[0.07]"
                >
                  <LayoutDashboard className="w-4 h-4" strokeWidth={1.5} />
                  Dashboard
                </Link>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-[#dc2626] dark:text-[#e5484d] hover:bg-black/[0.04] dark:hover:bg-white/[0.05]"
                >
                  <LogOut className="w-4 h-4" strokeWidth={1.5} />
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2 rounded-lg text-sm font-medium border border-black/[0.08] dark:border-white/[0.08] text-[#171717] dark:text-[#ededed]"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2 rounded-lg text-sm font-medium text-white bg-[#171717] dark:bg-[#ededed] dark:text-[#171717]"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
