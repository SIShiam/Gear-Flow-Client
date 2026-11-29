'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Equipment } from '../../../../types';
import { api } from '../../../../services/api';
import Badge from '../../../../components/common/Badge';
import LoadingSpinner from '../../../../components/common/LoadingSpinner';
import Swal from 'sweetalert2';
import { Check, X, Trash2, ExternalLink, Package, Edit, Save } from 'lucide-react';

export default function AdminEquipmentPage() {
  const [items, setItems] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);

  // Edit modal state
  const [editingItem, setEditingItem] = useState<Equipment | null>(null);
  const [editName, setEditName] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editQty, setEditQty] = useState(1);
  const [editLocation, setEditLocation] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);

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

  const openEditModal = (item: Equipment) => {
    setEditingItem(item);
    setEditName(item.name);
    setEditPrice(String(item.rentalPrice));
    setEditQty(item.availableQuantity);
    setEditLocation(item.location);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    setSavingEdit(true);
    try {
      await api.updateEquipment(editingItem._id, {
        name: editName,
        rentalPrice: Number(editPrice),
        availableQuantity: Number(editQty),
        location: editLocation,
      });

      setItems((prev) =>
        prev.map((i) =>
          i._id === editingItem._id
            ? {
                ...i,
                name: editName,
                rentalPrice: Number(editPrice),
                availableQuantity: Number(editQty),
                location: editLocation,
              }
            : i
        )
      );

      Swal.fire({
        icon: 'success',
        title: 'Equipment Updated',
        timer: 1500,
        showConfirmButton: false,
      });
      setEditingItem(null);
    } catch (err: any) {
      Swal.fire({ icon: 'error', title: 'Update Error', text: err.message });
    } finally {
      setSavingEdit(false);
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
                        onClick={() => openEditModal(eq)}
                        className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                        title="Update Equipment"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>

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

      {/* Update Equipment Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Update Equipment Listing
              </h3>
              <button
                onClick={() => setEditingItem(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1">
                  Equipment Name
                </label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1">
                    Rental Price ($)
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1">
                    Available Qty
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={editQty}
                    onChange={(e) => setEditQty(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  required
                  value={editLocation}
                  onChange={(e) => setEditLocation(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-500 disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{savingEdit ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
