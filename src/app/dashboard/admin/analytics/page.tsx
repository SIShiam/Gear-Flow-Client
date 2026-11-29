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
  const pieColors = ['#d97706', '#52525b', '#71717a', '#a1a1aa', '#3f3f46', '#27272a'];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <span className="text-xs font-medium text-[#737373] dark:text-[#85858b]">
          Platform overview
        </span>
        <h1 className="text-2xl sm:text-3xl font-medium text-[#171717] dark:text-[#ededed] tracking-tight mt-0.5">
          Admin analytics
        </h1>
        <p className="text-xs text-[#737373] dark:text-[#85858b] mt-1">
          Metrics across registered users, equipment fleet, booking volume, and gross revenue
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
        <div className="lg:col-span-7 p-6 rounded-xl bg-white dark:bg-[#19191b] border border-black/[0.08] dark:border-white/[0.08] space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-medium text-[#171717] dark:text-[#ededed]">
                Monthly revenue
              </h3>
              <p className="text-xs text-[#737373] dark:text-[#85858b]">Escrow transactions processed by month</p>
            </div>
            <BarChartIcon className="w-4 h-4 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.monthlyStats}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.12} />
                <XAxis dataKey="name" fontSize={11} stroke="#85858b" />
                <YAxis fontSize={11} stroke="#85858b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#19191b',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    color: '#ededed',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="revenue" fill="#d97706" radius={[4, 4, 0, 0]} name="Gross Revenue ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Equipment by Category Pie Chart */}
        <div className="lg:col-span-5 p-6 rounded-xl bg-white dark:bg-[#19191b] border border-black/[0.08] dark:border-white/[0.08] space-y-4">
          <div>
            <h3 className="text-base font-medium text-[#171717] dark:text-[#ededed]">
              Fleet by category
            </h3>
            <p className="text-xs text-[#737373] dark:text-[#85858b]">Approved inventory distribution</p>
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
