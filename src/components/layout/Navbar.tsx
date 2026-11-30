'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../common/ThemeToggle';
import {
  Menu,
  X,
  Search,
  User as UserIcon,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [promoVisible, setPromoVisible] = useState(true);
  const [navSearch, setNavSearch] = useState('');

  const getDashboardHref = () => {
    if (!user) return '/login';
    if (user.role === 'Admin') return '/dashboard/admin/analytics';
    if (user.role === 'Owner') return '/dashboard/owner/analytics';
    return '/dashboard/rentals';
  };

  const handleNavSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (navSearch.trim()) {
      router.push(`/equipment?search=${encodeURIComponent(navSearch.trim())}`);
    } else {
      router.push('/equipment');
    }
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
  };

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'All Equipment', href: '/equipment' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white dark:bg-[#0A0A0A] border-b border-black/10 dark:border-white/10 transition-colors">
      {/* Top Announcement Bar (SHOP.CO style) */}
      {promoVisible && (
        <div className="bg-black text-white dark:bg-white dark:text-black text-xs py-2.5 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="hidden sm:block w-4" />
            <p className="text-center font-normal tracking-wide mx-auto text-[11px] sm:text-xs">
              Sign up and get verified access to 1,500+ industrial &amp; creative machines.{' '}
              <Link href="/register" className="underline font-semibold ml-1">
                Sign Up Now
              </Link>
            </p>
            <button
              type="button"
              onClick={() => setPromoVisible(false)}
              aria-label="Close announcement"
              className="opacity-75 hover:opacity-100 transition-opacity shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-[72px] sm:h-20">
          {/* Left: Mobile Hamburger + Typographic Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 -ml-1.5 rounded-lg text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <Link href="/" className="flex items-center shrink-0">
              <span className="font-display font-black text-2xl sm:text-[28px] tracking-tighter uppercase text-black dark:text-white leading-none">
                GEARFLOW
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative px-3.5 py-2 rounded-full text-sm transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-black dark:text-white font-semibold'
                      : 'text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white font-normal'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#F0F0F0] dark:bg-white/10 -z-10"
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Header Pill Search */}
          <form onSubmit={handleNavSearch} className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-black/40 dark:text-white/40 absolute left-4 top-3.5" />
              <input
                type="text"
                value={navSearch}
                onChange={(e) => setNavSearch(e.target.value)}
                placeholder="Search for equipment..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-sm text-black dark:text-white placeholder:text-black/40 dark:placeholder:text-white/40 outline-none focus:ring-2 focus:ring-black/15 dark:focus:ring-white/20 transition-shadow"
              />
            </div>
          </form>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Mobile Search Toggle */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              className="md:hidden p-2 rounded-full text-black dark:text-white hover:bg-[#F0F0F0] dark:hover:bg-white/10 transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <ThemeToggle />

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1 sm:pr-3 rounded-full border border-black/10 dark:border-white/15 bg-[#F0F0F0] dark:bg-[#1C1C1E] hover:border-black/30 dark:hover:border-white/30 transition-colors"
                >
                  <img
                    src={user.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="hidden sm:block text-left text-xs">
                    <p className="font-semibold text-black dark:text-white leading-tight truncate max-w-[96px]">
                      {user.name.split(' ')[0]}
                    </p>
                    <span className="text-[10px] font-medium text-black/60 dark:text-white/60">
                      {user.role}
                    </span>
                  </div>
                  <ChevronDown className="hidden sm:block w-3.5 h-3.5 text-black/50 dark:text-white/50" />
                </button>

                {userDropdownOpen && (
                  <div
                    onMouseLeave={() => setUserDropdownOpen(false)}
                    className="absolute right-0 mt-2 w-60 rounded-2xl bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 shadow-xl p-2 z-50"
                  >
                    <div className="px-3 py-2 border-b border-black/10 dark:border-white/10 mb-1">
                      <p className="text-sm font-bold text-black dark:text-white truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-black/50 dark:text-white/50 truncate">
                        {user.email}
                      </p>
                      <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F0F0F0] dark:bg-white/10 text-black dark:text-white">
                        <ShieldCheck className="w-3 h-3" />
                        {user.role}
                      </div>
                    </div>

                    <Link
                      href={getDashboardHref()}
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-black dark:text-white hover:bg-[#F0F0F0] dark:hover:bg-white/10 transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4" />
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
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-black/75 dark:text-white/75 hover:bg-[#F0F0F0] dark:hover:bg-white/10 transition-colors"
                    >
                      <UserIcon className="w-4 h-4" />
                      My Profile
                    </Link>

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-full text-sm font-medium text-black dark:text-white hover:bg-[#F0F0F0] dark:hover:bg-white/10 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-black hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90 transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Expandable Search Bar */}
        {mobileSearchOpen && (
          <form onSubmit={handleNavSearch} className="md:hidden pb-3">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-black/40 dark:text-white/40 absolute left-4 top-3" />
              <input
                type="text"
                value={navSearch}
                onChange={(e) => setNavSearch(e.target.value)}
                placeholder="Search for equipment..."
                autoFocus
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-sm text-black dark:text-white outline-none"
              />
            </div>
          </form>
        )}
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#0A0A0A] px-4 pt-3 pb-6 space-y-3"
          >
            <div className="space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F0F0F0] dark:bg-white/10 text-black dark:text-white font-semibold'
                        : 'text-black/80 dark:text-white/80 hover:bg-[#F0F0F0] dark:hover:bg-white/10'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="pt-3 border-t border-black/10 dark:border-white/10">
              {user ? (
                <div className="space-y-2">
                  <Link
                    href={getDashboardHref()}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-3 rounded-full text-sm font-semibold text-white bg-black dark:bg-white dark:text-black justify-center"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Go to Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/40"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center py-2.5 rounded-full text-sm font-semibold border border-black/15 dark:border-white/15 text-black dark:text-white"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center py-2.5 rounded-full text-sm font-semibold text-white bg-black dark:bg-white dark:text-black"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
