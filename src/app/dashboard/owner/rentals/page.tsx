'use client';

import React, { useEffect, useState } from 'react';
import { Booking } from '../../../../types';
import { api } from '../../../../services/api';
import Badge from '../../../../components/common/Badge';
import LoadingSpinner from '../../../../components/common/LoadingSpinner';
import Swal from 'sweetalert2';
import { Clock, User, Check, PackageOpen } from 'lucide-react';

export default function OwnerRentalsPage() {
  const [rentals, setRentals] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRentals = async () => {
    try {
      const data = await api.getOwnerRentals();
      setRentals(data);
    } catch (err) {
      console.error('Failed to load owner rentals:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRentals();
  }, []);

  const handleUpdateStatus = async (bookingId: string, newStatus: string) => {
    try {
      await api.updateBookingStatus(bookingId, newStatus);
      setRentals((prev) =>
        prev.map((b) => (b._id === bookingId ? { ...b, bookingStatus: newStatus as any } : b))
      );
      Swal.fire({
        icon: 'success',
        title: 'Status Updated',
        text: `Rental status changed to ${newStatus}`,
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
          Owner Operations
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Equipment Rental Bookings
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Monitor all incoming customer rentals for your fleet and update dispatch statuses.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner size="md" label="Loading owner rentals..." />
      ) : rentals.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <PackageOpen className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            No Rental Bookings Received Yet
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            When contractors book your equipment listings, their rental orders and Stripe payments will appear here.
          </p>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                <tr>
                  <th className="px-6 py-4">Customer Info</th>
                  <th className="px-6 py-4">Equipment Details</th>
                  <th className="px-6 py-4">Duration & Units</th>
                  <th className="px-6 py-4">Booking Amount</th>
                  <th className="px-6 py-4">Payment</th>
                  <th className="px-6 py-4">Status & Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {rentals.map((r) => (
                  <tr
                    key={r._id}
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    {/* Customer Info */}
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white text-sm">
                          {r.customerName}
                        </p>
                        <span className="text-[10px] text-slate-400 block">{r.customerEmail}</span>
                        <span className="text-[10px] text-brand-600 dark:text-brand-400">
                          {r.contactNumber}
                        </span>
                      </div>
                    </td>

                    {/* Equipment Details */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={r.equipmentImage}
                          alt={r.equipmentName}
                          className="w-10 h-10 rounded-xl object-cover shrink-0"
                        />
                        <div>
                          <p className="font-bold text-slate-800 dark:text-slate-200 line-clamp-1">
                            {r.equipmentName}
                          </p>
                          <span className="text-[10px] text-slate-400">{r.deliveryAddress}</span>
                        </div>
                      </div>
                    </td>

                    {/* Duration & Units */}
                    <td className="px-6 py-4">
                      <div>
                        <span className="font-bold text-slate-800 dark:text-slate-200 block">
                          {r.rentalDuration} Day(s)
                        </span>
                        <span className="text-[10px] text-slate-400">
                          Qty: {r.requiredQuantity} Unit(s)
                        </span>
                      </div>
                    </td>

                    {/* Booking Amount */}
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

                    {/* Status & Change Action */}
                    <td className="px-6 py-4">
                      <select
                        value={r.bookingStatus}
                        onChange={(e) => handleUpdateStatus(r._id, e.target.value)}
                        className="py-1 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold outline-none"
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
