'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Equipment } from '../../../../types';
import { api } from '../../../../services/api';
import Badge from '../../../../components/common/Badge';
import LoadingSpinner from '../../../../components/common/LoadingSpinner';
import Swal from 'sweetalert2';
import {
  Package,
  PlusCircle,
  Edit,
  Trash2,
  ExternalLink,
  X,
  Save,
} from 'lucide-react';

export default function MyEquipmentPage() {
  const [items, setItems] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);

  // Edit modal state
  const [editingItem, setEditingItem] = useState<Equipment | null>(null);
  const [editPrice, setEditPrice] = useState('');
  const [editQty, setEditQty] = useState(1);
  const [editName, setEditName] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);

  const fetchMyEquipment = async () => {
    try {
      const data = await api.getOwnerEquipment();
      setItems(data);
    } catch (err) {
      console.error('Failed to load owner equipment:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyEquipment();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    const confirm = await Swal.fire({
      title: 'Delete Equipment?',
      text: `Are you sure you want to permanently remove "${name}" from your active fleet?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, Delete',
    });

    if (confirm.isConfirmed) {
      try {
        await api.deleteEquipment(id);
        setItems((prev) => prev.filter((i) => i._id !== id));
        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'Equipment removed successfully.',
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (err: any) {
        Swal.fire({ icon: 'error', title: 'Error', text: err.message || 'Failed to delete' });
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            Owner Fleet Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            My Equipment Fleet
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage listings, track approval status, and update rates.
          </p>
        </div>

        <Link
          href="/dashboard/owner/add-equipment"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-500 shadow-md shadow-brand-500/20 transition-all self-start"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Equipment</span>
        </Link>
      </div>

      {loading ? (
        <LoadingSpinner size="md" label="Loading fleet items..." />
      ) : items.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <Package className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            No Equipment Listed
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            You have not listed any machinery yet. Start monetizing your idle equipment fleet today.
          </p>
          <Link
            href="/dashboard/owner/add-equipment"
            className="inline-block px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-500"
          >
            Add Your First Machine
          </Link>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                <tr>
                  <th className="px-6 py-4">Equipment</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Rental Rate</th>
                  <th className="px-6 py-4">Available Units</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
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

                    <td className="px-6 py-4 font-black text-slate-900 dark:text-white text-sm">
                      ${eq.rentalPrice}/{eq.rentalType.toLowerCase()}
                    </td>

                    <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-200">
                      {eq.availableQuantity} Unit(s)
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

                    <td className="px-6 py-4 text-right space-x-2">
                      <Link
                        href={`/equipment/${eq._id}`}
                        className="inline-flex items-center p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                        title="View Details Page"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        onClick={() => openEditModal(eq)}
                        className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-amber-50 dark:hover:bg-amber-950/40 text-brand-600 dark:text-brand-400 transition-colors"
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

      {/* Edit Equipment Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                Edit Equipment Listing
              </h3>
              <button
                onClick={() => setEditingItem(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">
                  Equipment Title
                </label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">
                    Rental Rate ($)
                  </label>
                  <input
                    type="number"
                    required
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">
                    Available Units
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={editQty}
                    onChange={(e) => setEditQty(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  required
                  value={editLocation}
                  onChange={(e) => setEditLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="px-5 py-2 rounded-xl font-bold text-white bg-brand-600 hover:bg-brand-500 flex items-center gap-1.5"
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
