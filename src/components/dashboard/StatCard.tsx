'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    positive: boolean;
  };
  color?: 'amber' | 'blue' | 'emerald' | 'purple';
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  trend,
}) => {
  return (
    <div className="p-5 rounded-xl bg-white dark:bg-[#19191b] border border-black/[0.08] dark:border-white/[0.08] flex flex-col justify-between">
      <div>
        <span className="text-xs font-normal text-[#737373] dark:text-[#85858b]">
          {title}
        </span>
        <h3 className="text-2xl lg:text-[28px] font-medium text-[#171717] dark:text-[#ededed] mt-1.5 tabular-nums leading-none">
          {value}
        </h3>
      </div>

      {(subtitle || trend) && (
        <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between text-xs">
          {subtitle && (
            <span className="text-[#737373] dark:text-[#85858b]">{subtitle}</span>
          )}
          {trend && (
            <span
              className={`font-medium tabular-nums ${
                trend.positive ? 'text-[#16a34a] dark:text-[#4cc38a]' : 'text-[#dc2626] dark:text-[#e5484d]'
              }`}
            >
              {trend.positive ? '+' : ''}
              {trend.value}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default StatCard;
