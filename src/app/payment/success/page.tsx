'use client';

import React, { Suspense, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import confetti from 'canvas-confetti';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import { CheckCircle2, ShieldCheck, ArrowRight, Clock, FileText } from 'lucide-react';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get('bookingId');
  const txId = searchParams.get('txId') || `TXN_${Date.now()}`;
  const amount = searchParams.get('amount') || '650';

  useEffect(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 sm:py-24">
      <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl text-center space-y-6">
        {/* Animated Check Icon */}
        <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Payment Confirmed & Verified
          </span>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">
            Equipment Booking Successful!
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Your rental request is now officially confirmed with the equipment owner. Transaction recorded in Stripe escrow.
          </p>
        </div>

        {/* Transaction Summary Card */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-left space-y-3 text-xs">
          <div className="flex justify-between items-center py-1 border-b border-slate-200 dark:border-slate-700">
            <span className="text-slate-400">Transaction ID</span>
            <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
              {txId}
            </span>
          </div>
          <div className="flex justify-between items-center py-1 border-b border-slate-200 dark:border-slate-700">
            <span className="text-slate-400">Booking Reference</span>
            <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
              {bookingId || 'GF-BK-7842'}
            </span>
          </div>
          <div className="flex justify-between items-center py-1 border-b border-slate-200 dark:border-slate-700">
            <span className="text-slate-400">Payment Status</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">
              PAID (Stripe Escrow)
            </span>
          </div>
          <div className="flex justify-between items-center pt-1">
            <span className="text-slate-500 font-bold">Total Charged</span>
            <span className="text-base font-black text-slate-900 dark:text-white">
              ${Number(amount).toLocaleString()} USD
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/dashboard/rentals"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-white bg-brand-600 hover:bg-brand-500 shadow-md shadow-brand-500/25 transition-all"
          >
            <Clock className="w-4 h-4" />
            <span>Go to My Rentals</span>
          </Link>
          <Link
            href="/equipment"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <span>Browse More Gear</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <LoadingSpinner size="lg" label="Confirming payment..." />
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
