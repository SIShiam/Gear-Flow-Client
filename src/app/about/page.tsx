import React from 'react';
import Link from 'next/link';
import { Wrench, Shield, Users, Award, CheckCircle, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Hero */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
          Our Mission & Legacy
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Pioneering the Next Era of Industrial Equipment Sharing
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          GearFlow was founded to bridge the gap between capital-intensive machinery ownership and on-demand contractor logistics. We believe no job site should stall due to procurement friction.
        </p>
      </div>

      {/* 3 Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-500 flex items-center justify-center">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Uncompromising Trust</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Every equipment item listed on our platform undergoes rigorous multi-point mechanical inspection, maintenance tracking, and owner identity verification.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-500 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Escrow Transparency</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Stripe-backed financial escrow guarantees funds are secured safely until both parties verify successful machinery handoff and operational status.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-500 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Community Driven</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Empowering regional equipment owners to turn dormant excavators, trailers, tractors, and cameras into sustainable monthly revenue streams.
          </p>
        </div>
      </div>

      {/* Verification Standards */}
      <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-6">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl sm:text-3xl font-black">Our Certified Guarantee</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            All equipment bookings feature built-in damage protection, certified operator checks, and 24/7 emergency roadside or job site dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-slate-300">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Guaranteed same-day replacement in event of mechanical fault</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Direct Stripe automated invoices and tax receipts</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>FAA, OSHA, and ANSI compliant equipment certifications</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Zero cancellation penalty up to 24 hours prior to dispatch</span>
          </div>
        </div>
      </div>
    </div>
  );
}
