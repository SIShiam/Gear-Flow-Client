'use client';

import React, { useEffect, useState } from 'react';
import { OwnerAnalytics } from '../../../../types';
import { api } from '../../../../services/api';
import StatCard from '../../../../components/dashboard/StatCard';
import LoadingSpinner from '../../../../components/common/LoadingSpinner';
import {
  Package,
  Clock,
  DollarSign,
  TrendingUp,
  AlertCircle,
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

export default function OwnerAnalyticsPage() {
  const [data, setData] = useState<OwnerAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.getOwnerAnalytics();
        setData(res);
      } catch (err) {
        console.error('Failed to load owner analytics:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading || !data) {
    return <LoadingSpinner size="lg" label="Computing fleet analytics..." />;
  }

  const { stats, charts } = data;
  const pieColors = ['#10b981', '#0ea5e9', '#f59e0b', '#ef4444'];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          Challenge 3: Owner Performance Metrics
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Fleet Revenue & Activity
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Monitor your equipment listing earnings, active bookings, and rental completion rates.
        </p>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Listed Fleet"
          value={stats.totalEquipment}
          subtitle={`${stats.pendingEquipment} Pending Review`}
          icon={Package}
          color="amber"
        />
        <StatCard
          title="Completed Rentals"
          value={stats.completedRentals}
          subtitle="Fulfilled orders"
          icon={Clock}
          color="emerald"
        />
        <StatCard
          title="Total Bookings"
          value={stats.totalBookings}
          subtitle="All-time requests"
          icon={TrendingUp}
          color="blue"
        />
        <StatCard
          title="Total Earnings"
          value={`$${stats.totalEarnings.toLocaleString()}`}
          subtitle="Escrow realized"
          icon={DollarSign}
          trend={{ value: '18% this month', positive: true }}
          color="emerald"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Monthly Revenue Bar Chart */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Monthly Rental Earnings ($)
              </h3>
              <p className="text-xs text-slate-400">Net revenue credited to your owner balance</p>
            </div>
            <div className="p-2 rounded-xl bg-brand-50 dark:bg-brand-950/40 text-brand-500">
              <BarChartIcon className="w-4 h-4" />
            </div>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.monthlyEarnings}>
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
                <Bar dataKey="earnings" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Pie Chart */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Rental Status Breakdown
            </h3>
            <p className="text-xs text-slate-400">Completed vs Confirmed</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={charts.statusDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {charts.statusDistribution.map((_, index) => (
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
