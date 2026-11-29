'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import DashboardSidebar from '../../components/dashboard/DashboardSidebar';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [loading, user, router]);

  // Prevent flicker or redirect on refresh while checking authentication session
  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <LoadingSpinner size="lg" label="Restoring verified session..." />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-5rem)]">
      <DashboardSidebar />
      <section className="flex-1 p-4 sm:p-6 lg:p-10 bg-slate-50/60 dark:bg-slate-950/60 overflow-y-auto min-w-0">
        <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">{children}</div>
      </section>
    </div>
  );
}
