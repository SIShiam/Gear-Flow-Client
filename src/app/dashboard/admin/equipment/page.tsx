'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Equipment } from '../../../../types';
import { api } from '../../../../services/api';
import Badge from '../../../../components/common/Badge';
import LoadingSpinner from '../../../../components/common/LoadingSpinner';
import Swal from 'sweetalert2';
import { Check, X, Trash2, ExternalLink, Package } from 'lucide-react';

export default function AdminEquipmentPage() {
  const [items, setItems] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAllEquipment = async () => {
    try {
      const data = await api.getAdminAllEquipment();
      setItems(data);
    } catch (err) {
      console.error('Failed to load admin equipment:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllEquipment();
  }, []);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await api.updateEquipmentStatus(id, newStatus);
      setItems((prev) =>
        prev.map((i) => (i._id === id ? { ...i, status: newStatus as any } : i))
      );
      Swal.fire({
        icon: 'success',
        title: `Status Changed to ${newStatus}`,
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err: any) {
      Swal.fire({ icon: 'error', title: 'Error', text: err.message });
    }
  };

  const handleDelete = async (id: string, name: string) => {
    const confirm = await Swal.fire({
      title: 'Remove Listing?',
      text: `Are you sure you want to delete "${name}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      confirmButtonText: 'Yes, Delete',
    });

    if (confirm.isConfirmed) {
      try {
        await api.deleteEquipment(id);
        setItems((prev) => prev.filter((i) => i._id !== id));
        Swal.fire({ icon: 'success', title: 'Deleted', timer: 1500, showConfirmButton: false });
      } catch (err: any) {
        Swal.fire({ icon: 'error', title: 'Error', text: err.message });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          Quality Control & Moderation
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Review Platform Equipment
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Approve or reject submitted machinery listings before they appear in public search results.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner size="md" label="Loading equipment fleet..." />
      ) : (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                <tr>
                  <th className="px-6 py-4">Equipment</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Owner</th>
                  <th className="px-6 py-4">Rate & Units</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Moderation Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {items.map((eq) => (
                  <tr
                    key={eq._id}
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={eq.image}
                          alt={eq.name}
                          className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                        />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1">
                            {eq.name}
                          </p>
                          <span className="text-[10px] text-slate-400">
                            {eq.location} • {eq.brand}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">
                      {eq.category}
                    </td>

                    <td className="px-6 py-4">
                      <div>
                        <span className="font-bold text-slate-800 dark:text-slate-200 block">
                          {eq.ownerName}
                        </span>
                        <span className="text-[10px] text-slate-400">{eq.ownerEmail}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div>
                        <span className="font-black text-slate-900 dark:text-white block">
                          ${eq.rentalPrice}/{eq.rentalType.toLowerCase()}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {eq.availableQuantity} Unit(s)
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          eq.status === 'Approved'
                            ? 'success'
                            : eq.status === 'Rejected'
                            ? 'danger'
                            : 'warning'
                        }
                      >
                        {eq.status}
                      </Badge>
                    </td>

                    <td className="px-6 py-4 text-right space-x-1.5">
                      <Link
                        href={`/equipment/${eq._id}`}
                        className="inline-flex items-center p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                        title="View Public Page"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>

                      {eq.status !== 'Approved' && (
                        <button
                          onClick={() => handleStatusChange(eq._id, 'Approved')}
                          className="p-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition-colors"
                          title="Approve Listing"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {eq.status !== 'Rejected' && (
                        <button
                          onClick={() => handleStatusChange(eq._id, 'Rejected')}
                          className="p-1.5 rounded-xl bg-yellow-500 hover:bg-yellow-600 text-white font-bold transition-colors"
                          title="Reject Listing"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}

                      <button
                        onClick={() => handleDelete(eq._id, eq.name)}
                        className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-500 transition-colors"
                        title="Delete Equipment"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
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
