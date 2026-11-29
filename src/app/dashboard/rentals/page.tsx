'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Booking } from '../../../types';
import { api } from '../../../services/api';
import Badge from '../../../components/common/Badge';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import { Clock, Calendar, CheckCircle, PackageOpen, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export default function MyRentalsPage() {
  const [rentals, setRentals] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(rentals.length / pageSize));
  const paginatedRentals = rentals.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    const fetchRentals = async () => {
      try {
        const data = await api.getCustomerRentals();
        setRentals(data);
      } catch (err) {
        console.error('Failed to load rentals:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRentals();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            Customer Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            My Equipment Rentals
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Track active reservations, payment history, and return schedules.
          </p>
        </div>
        <Link
          href="/equipment"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-500 shadow-md shadow-brand-500/20 transition-all self-start"
        >
          <span>Rent New Equipment</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Rentals Table */}
      {loading ? (
        <LoadingSpinner size="md" label="Loading rental bookings..." />
      ) : rentals.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <PackageOpen className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            No Rental Bookings Yet
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            You haven't reserved any equipment yet. Explore our catalog to find machines for your projects.
          </p>
          <Link
            href="/equipment"
            className="inline-block px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-500"
          >
            Browse Equipment Now
          </Link>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                <tr>
                  <th className="px-6 py-4">Equipment</th>
                  <th className="px-6 py-4">Rental Duration</th>
                  <th className="px-6 py-4">Booking Date</th>
                  <th className="px-6 py-4">Total Amount</th>
                  <th className="px-6 py-4">Payment</th>
                  <th className="px-6 py-4">Booking Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {paginatedRentals.map((r) => (
                  <tr
                    key={r._id}
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    {/* Equipment Info */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={r.equipmentImage}
                          alt={r.equipmentName}
                          className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                        />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1">
                            {r.equipmentName}
                          </p>
                          <span className="text-[10px] text-slate-400">
                            {r.category} • {r.requiredQuantity} Unit(s)
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Rental Period */}
                    <td className="px-6 py-4">
                      <div className="space-y-0.5">
                        <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                          {new Date(r.rentalStartDate).toLocaleDateString()} -{' '}
                          {new Date(r.rentalEndDate).toLocaleDateString()}
                        </span>
                        <span className="text-[10px] text-brand-600 dark:text-brand-400 font-bold">
                          {r.rentalDuration} Day(s)
                        </span>
                      </div>
                    </td>

                    {/* Booking Date */}
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(r.createdAt).toLocaleDateString()}
                    </td>

                    {/* Total Amount */}
                    <td className="px-6 py-4 font-black text-slate-900 dark:text-white text-sm">
                      ${r.totalAmount?.toLocaleString()}
                    </td>

                    {/* Payment Status */}
                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          r.paymentStatus === 'Paid'
                            ? 'success'
                            : r.paymentStatus === 'Failed'
                            ? 'danger'
                            : 'warning'
                        }
                      >
                        {r.paymentStatus}
                      </Badge>
                    </td>

                    {/* Booking Status */}
                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          r.bookingStatus === 'Confirmed' || r.bookingStatus === 'Completed'
                            ? 'success'
                            : r.bookingStatus === 'Ongoing'
                            ? 'info'
                            : r.bookingStatus === 'Cancelled'
                            ? 'danger'
                            : 'warning'
                        }
                      >
                        {r.bookingStatus}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-500">
                Page {page} of {totalPages} ({rentals.length} bookings)
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
