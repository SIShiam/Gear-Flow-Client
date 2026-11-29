'use client';

import React, { useEffect, useState } from 'react';
import { Booking } from '../../../../types';
import { api } from '../../../../services/api';
import Badge from '../../../../components/common/Badge';
import LoadingSpinner from '../../../../components/common/LoadingSpinner';
import Swal from 'sweetalert2';
import { Clock, ShieldCheck, CheckCircle } from 'lucide-react';

export default function AdminRentalsPage() {
  const [rentals, setRentals] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAllRentals = async () => {
    try {
      const data = await api.getAdminAllRentals();
      setRentals(data);
    } catch (err) {
      console.error('Failed to load admin rentals:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllRentals();
  }, []);

  const handleUpdateStatus = async (id: string, status: string) => {
    try {
      await api.updateBookingStatus(id, status);
      setRentals((prev) =>
        prev.map((r) => (r._id === id ? { ...r, bookingStatus: status as any } : r))
      );
      Swal.fire({
        icon: 'success',
        title: `Status Updated to ${status}`,
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err: any) {
      Swal.fire({ icon: 'error', title: 'Error', text: err.message });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          Global Rental Oversight
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          All Platform Rental Orders
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Monitor all active customer bookings, owner dispatches, and escrow transactions.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner size="md" label="Loading platform rental logs..." />
      ) : (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                <tr>
                  <th className="px-6 py-4">Customer Info</th>
                  <th className="px-6 py-4">Equipment & Owner</th>
                  <th className="px-6 py-4">Rental Duration</th>
                  <th className="px-6 py-4">Amount & TxID</th>
                  <th className="px-6 py-4">Payment</th>
                  <th className="px-6 py-4">Booking Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {rentals.map((r) => (
                  <tr
                    key={r._id}
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    {/* Customer */}
                    <td className="px-6 py-4">
                      <div>
                        <span className="font-bold text-slate-900 dark:text-white text-sm block">
                          {r.customerName}
                        </span>
                        <span className="text-[10px] text-slate-400">{r.customerEmail}</span>
                        <span className="text-[10px] text-brand-600 dark:text-brand-400 block">
                          {r.contactNumber}
                        </span>
                      </div>
                    </td>

                    {/* Equipment & Owner */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={r.equipmentImage}
                          alt={r.equipmentName}
                          className="w-10 h-10 rounded-xl object-cover shrink-0"
                        />
                        <div>
                          <p className="font-bold text-slate-800 dark:text-slate-200 line-clamp-1">
                            {r.equipmentName}
                          </p>
                          <span className="text-[10px] text-slate-400">
                            Owner: {r.ownerName}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Duration */}
                    <td className="px-6 py-4">
                      <div>
                        <span className="font-bold text-slate-800 dark:text-slate-200 block">
                          {r.rentalDuration} Day(s)
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {new Date(r.rentalStartDate).toLocaleDateString()} -{' '}
                          {new Date(r.rentalEndDate).toLocaleDateString()}
                        </span>
                      </div>
                    </td>

                    {/* Booking Amount & TxID */}
                    <td className="px-6 py-4">
                      <div>
                        <span className="font-black text-slate-900 dark:text-white text-sm block">
                          ${r.totalAmount?.toLocaleString()}
                        </span>
                        <span className="font-mono text-[9px] text-slate-400 block truncate max-w-[120px]">
                          {r.transactionId || 'Pending'}
                        </span>
                      </div>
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

                    {/* Booking Status Selector */}
                    <td className="px-6 py-4">
                      <select
                        value={r.bookingStatus}
                        onChange={(e) => handleUpdateStatus(r._id, e.target.value)}
                        className="py-1 px-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold outline-none"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Ongoing">Ongoing</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
