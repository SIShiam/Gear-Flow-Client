'use client';

import React, { useEffect, useState } from 'react';
import { AdminAnalytics } from '../../../../types';
import { api } from '../../../../services/api';
import StatCard from '../../../../components/dashboard/StatCard';
import LoadingSpinner from '../../../../components/common/LoadingSpinner';
import {
  Users,
  Package,
  Clock,
  DollarSign,
  AlertCircle,
  TrendingUp,
  BarChart as BarChartIcon,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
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
    return <LoadingSpinner size="lg" label="Aggregating platform analytics..." />;
  }

  const { stats, charts } = data;
  const pieColors = ['#f59e0b', '#0284c7', '#10b981', '#8b5cf6', '#ec4899', '#f97316'];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          Challenge 3: Platform Overview
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Admin Dashboard Analytics
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Aggregated real-time metrics across registered users, equipment fleet, booking volume, and gross revenue.
        </p>
      </div>

      {/* 6 Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <StatCard
          title="Total Registered Users"
          value={stats.totalUsers}
          subtitle="Customers, Owners & Staff"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Total Listed Equipment"
          value={stats.totalEquipment}
          subtitle="Fleet inventory"
          icon={Package}
          color="amber"
        />
        <StatCard
          title="Pending Approvals"
          value={stats.pendingApprovals}
          subtitle="Awaiting admin action"
          icon={AlertCircle}
          color="purple"
        />
        <StatCard
          title="Total Booking Orders"
          value={stats.totalBookings}
          subtitle="All platform reservations"
          icon={Clock}
          color="blue"
        />
        <StatCard
          title="Completed Rentals"
          value={stats.completedRentals}
          subtitle="Successfully fulfilled"
          icon={TrendingUp}
          color="emerald"
        />
        <StatCard
          title="Gross Platform Revenue"
          value={`$${stats.totalRevenue.toLocaleString()}`}
          subtitle="Processed via Stripe"
          icon={DollarSign}
          trend={{ value: '24% vs last period', positive: true }}
          color="emerald"
        />
      </div>

      {/* Interactive Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Monthly Booking & Revenue Bar Chart */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Monthly Booking Volume & Revenue ($)
              </h3>
              <p className="text-xs text-slate-400">Escrow transactions processed by month</p>
            </div>
            <div className="p-2 rounded-xl bg-brand-50 dark:bg-brand-950/40 text-brand-500">
              <BarChartIcon className="w-4 h-4" />
            </div>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.monthlyStats}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="name" fontSize={11} stroke="#94a3b8" />
                <YAxis fontSize={11} stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="revenue" fill="#f59e0b" radius={[6, 6, 0, 0]} name="Gross Revenue ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Equipment by Category Pie Chart */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Fleet by Industry Category
            </h3>
            <p className="text-xs text-slate-400">Distribution of approved inventory</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={charts.equipmentByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {charts.equipmentByCategory.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
