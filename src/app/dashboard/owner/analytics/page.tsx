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
  const pieColors = ['#d97706', '#52525b', '#71717a', '#a1a1aa'];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <span className="text-xs font-medium text-[#737373] dark:text-[#85858b]">
          Owner performance
        </span>
        <h1 className="text-2xl sm:text-3xl font-medium text-[#171717] dark:text-[#ededed] tracking-tight mt-0.5">
          Fleet revenue and activity
        </h1>
        <p className="text-xs text-[#737373] dark:text-[#85858b] mt-1">
          Equipment listing earnings, active bookings, and rental completion rates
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
        <div className="lg:col-span-8 p-6 rounded-xl bg-white dark:bg-[#19191b] border border-black/[0.08] dark:border-white/[0.08] space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-medium text-[#171717] dark:text-[#ededed]">
                Monthly rental earnings
              </h3>
              <p className="text-xs text-[#737373] dark:text-[#85858b]">Net revenue credited to your owner balance</p>
            </div>
            <BarChartIcon className="w-4 h-4 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.monthlyEarnings}>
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
                <Bar dataKey="earnings" fill="#d97706" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Pie Chart */}
        <div className="lg:col-span-4 p-6 rounded-xl bg-white dark:bg-[#19191b] border border-black/[0.08] dark:border-white/[0.08] space-y-4">
          <div>
            <h3 className="text-base font-medium text-[#171717] dark:text-[#ededed]">
              Rental status breakdown
            </h3>
            <p className="text-xs text-[#737373] dark:text-[#85858b]">Completed vs confirmed</p>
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
