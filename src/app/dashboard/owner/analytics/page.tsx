'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { OwnerAnalytics } from '../../../../types';
import { api } from '../../../../services/api';
import LoadingSpinner from '../../../../components/common/LoadingSpinner';
import {
  Package,
  Clock,
  DollarSign,
  TrendingUp,
  PlusCircle,
  BarChart as BarChartIcon,
  ShieldCheck,
  ArrowUpRight,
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
    return <LoadingSpinner size="lg" label="Computing your fleet earnings..." />;
  }

  const { stats, charts } = data;
  const pieColors = ['#10b981', '#0ea5e9', '#f59e0b', '#ef4444'];
  const completionRate =
    stats.totalBookings > 0
      ? Math.round((stats.completedRentals / stats.totalBookings) * 100)
      : 0;

  return (
    <div className="space-y-8">
      {/* Owner Studio Header (Distinct Business Owner Identity) */}
      <div className="rounded-[24px] bg-[#F2F0F1] dark:bg-[#161618] border border-black/10 dark:border-white/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Owner Fleet Studio</span>
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-black dark:text-white">
            My Fleet Earnings &amp; Rentals
          </h1>
          <p className="text-xs sm:text-sm text-black/60 dark:text-white/60 max-w-xl">
            Track revenue from your listed machinery, monitor incoming customer bookings, and grow your rental business.
          </p>
        </div>

        {/* Owner Quick Actions */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/dashboard/owner/add-equipment"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-black hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90 transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add New Equipment</span>
          </Link>
          <Link
            href="/dashboard/owner/my-equipment"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold border border-black/15 dark:border-white/15 text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <span>Manage Fleet</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Asymmetric Owner Earnings Spotlight + Operational Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Net Earnings Spotlight Card */}
        <div className="lg:col-span-5 p-6 sm:p-7 rounded-[24px] bg-emerald-950 text-white flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Net Owner Earnings
            </span>
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-300">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>

          <div>
            <div className="text-4xl sm:text-5xl font-black tracking-tight">
              ${stats.totalEarnings.toLocaleString()}
            </div>
            <p className="text-xs text-emerald-200/80 mt-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Stripe Escrow Payouts Active • +18% this month</span>
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-emerald-200/80">Booking Fulfillment Rate</span>
              <span className="font-bold text-white">{completionRate}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right: 3 Operational Fleet Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-6 rounded-[24px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 flex flex-col justify-between space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-[#F0F0F0] dark:bg-white/10 flex items-center justify-center text-black dark:text-white">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-black/50 dark:text-white/50">
                My Listed Fleet
              </span>
              <div className="text-3xl font-extrabold text-black dark:text-white mt-1">
                {stats.totalEquipment}
              </div>
              <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-1">
                {stats.pendingEquipment} awaiting admin approval
              </p>
            </div>
          </div>

          <div className="p-6 rounded-[24px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 flex flex-col justify-between space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-black/50 dark:text-white/50">
                Completed Rentals
              </span>
              <div className="text-3xl font-extrabold text-black dark:text-white mt-1">
                {stats.completedRentals}
              </div>
              <p className="text-xs text-black/50 dark:text-white/50 mt-1">
                Successfully returned
              </p>
            </div>
          </div>

          <div className="p-6 rounded-[24px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 flex flex-col justify-between space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-600 dark:text-sky-400">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-black/50 dark:text-white/50">
                Total Bookings
              </span>
              <div className="text-3xl font-extrabold text-black dark:text-white mt-1">
                {stats.totalBookings}
              </div>
              <p className="text-xs text-black/50 dark:text-white/50 mt-1">
                All-time customer orders
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Owner Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Revenue Bar Chart */}
        <div className="lg:col-span-8 p-6 rounded-[24px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-black dark:text-white">
                Monthly Rental Earnings ($)
              </h3>
              <p className="text-xs text-black/50 dark:text-white/50">
                Net revenue credited to your owner balance
              </p>
            </div>
            <div className="p-2.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <BarChartIcon className="w-4 h-4" />
            </div>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.monthlyEarnings}>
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
                <Bar dataKey="earnings" fill="#10b981" radius={[8, 8, 0, 0]} name="Earnings ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Pie Chart */}
        <div className="lg:col-span-4 p-6 rounded-[24px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 space-y-4">
          <div>
            <h3 className="text-base font-bold text-black dark:text-white">
              Order Status Breakdown
            </h3>
            <p className="text-xs text-black/50 dark:text-white/50">
              Completed, Confirmed &amp; Pending
            </p>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={charts.statusDistribution}
                  cx="50%"
                  cy="45%"
                  innerRadius={50}
                  outerRadius={78}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {charts.statusDistribution.map((entry, index) => (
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
