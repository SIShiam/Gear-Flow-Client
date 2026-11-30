'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AdminAnalytics } from '../../../../types';
import { api } from '../../../../services/api';
import LoadingSpinner from '../../../../components/common/LoadingSpinner';
import {
  Users,
  Package,
  Clock,
  DollarSign,
  AlertCircle,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  CheckSquare,
  Activity,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AdminAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.getAdminAnalytics();
        setData(res);
      } catch (err) {
        console.error('Failed to load admin analytics:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading || !data) {
    return <LoadingSpinner size="lg" label="Aggregating platform governance metrics..." />;
  }

  const { stats, charts } = data;
  const pieColors = ['#6366f1', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

  const adminKpis = [
    {
      label: 'Registered Users',
      value: stats.totalUsers,
      note: 'Customers, Owners & Admins',
      icon: Users,
      accent: 'text-indigo-500 bg-indigo-500/10',
    },
    {
      label: 'Platform Equipment',
      value: stats.totalEquipment,
      note: 'Total listed inventory',
      icon: Package,
      accent: 'text-sky-500 bg-sky-500/10',
    },
    {
      label: 'Pending Approvals',
      value: stats.pendingApprovals,
      note: 'Awaiting moderation',
      icon: AlertCircle,
      accent:
        stats.pendingApprovals > 0
          ? 'text-amber-500 bg-amber-500/15'
          : 'text-emerald-500 bg-emerald-500/10',
    },
    {
      label: 'Total Booking Orders',
      value: stats.totalBookings,
      note: 'Marketplace-wide orders',
      icon: Clock,
      accent: 'text-violet-500 bg-violet-500/10',
    },
    {
      label: 'Completed Rentals',
      value: stats.completedRentals,
      note: 'Fulfilled contracts',
      icon: TrendingUp,
      accent: 'text-emerald-500 bg-emerald-500/10',
    },
    {
      label: 'Gross Platform Volume',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      note: 'Processed via Stripe',
      icon: DollarSign,
      accent: 'text-emerald-500 bg-emerald-500/10',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Executive Command Banner (Admin-Specific) */}
      <div className="rounded-[24px] bg-black text-white dark:bg-[#161618] border border-black/10 dark:border-white/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-[11px] font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin Command Center</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight">
            Platform Governance &amp; Oversight
          </h1>
          <p className="text-xs sm:text-sm text-white/65 max-w-xl">
            Monitor marketplace health, moderate equipment listings, manage user roles, and track global Stripe volume.
          </p>
        </div>

        {/* Quick Governance Actions */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href="/dashboard/admin/equipment"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-white text-black hover:bg-white/90 transition-colors"
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>Review Equipment ({stats.pendingApprovals})</span>
          </Link>
          <Link
            href="/dashboard/admin/users"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold border border-white/25 text-white hover:bg-white/10 transition-colors"
          >
            <Users className="w-3.5 h-3.5" />
            <span>Manage Users</span>
          </Link>
          <Link
            href="/dashboard/admin/rentals"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold border border-white/25 text-white hover:bg-white/10 transition-colors"
          >
            <span>All Rentals</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 6 Governance KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {adminKpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="p-5 rounded-[20px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-black/50 dark:text-white/50">
                  {kpi.label}
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-black dark:text-white">
                  {kpi.value}
                </div>
                <p className="text-xs text-black/50 dark:text-white/50">{kpi.note}</p>
              </div>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${kpi.accent}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Admin Charts: Area Growth Curve + Category Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Platform Monthly Volume Area Chart */}
        <div className="lg:col-span-7 p-6 rounded-[24px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-black dark:text-white">
                Global Marketplace Revenue Trajectory
              </h3>
              <p className="text-xs text-black/50 dark:text-white/50">
                Monthly gross Stripe transactions across all owners
              </p>
            </div>
            <div className="p-2.5 rounded-full bg-indigo-500/10 text-indigo-500">
              <Activity className="w-4 h-4" />
            </div>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={charts.monthlyStats}>
                <defs>
                  <linearGradient id="adminRevGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.12} />
                <XAxis dataKey="name" fontSize={11} stroke="#94a3b8" />
                <YAxis fontSize={11} stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111111',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#adminRevGrad)"
                  name="Gross Revenue ($)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Fleet by Industry Category */}
        <div className="lg:col-span-5 p-6 rounded-[24px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 space-y-4">
          <div>
            <h3 className="text-base font-bold text-black dark:text-white">
              Marketplace Fleet by Category
            </h3>
            <p className="text-xs text-black/50 dark:text-white/50">
              Distribution of approved &amp; pending listings
            </p>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={charts.equipmentByCategory}
                  cx="50%"
                  cy="45%"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {charts.equipmentByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111111',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
