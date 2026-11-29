'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { FavoriteItem } from '../../../types';
import { api } from '../../../services/api';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import Swal from 'sweetalert2';
import { Heart, Trash2, ArrowRight, PackageOpen } from 'lucide-react';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    try {
      const data = await api.getMyFavorites();
      setFavorites(data);
    } catch (err) {
      console.error('Failed to load favorites:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleRemove = async (favId: string) => {
    try {
      await api.removeFavorite(favId);
      setFavorites((prev) => prev.filter((f) => f._id !== favId));
      Swal.fire({
        icon: 'success',
        title: 'Removed from Favorites',
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err: any) {
      Swal.fire({ icon: 'error', title: 'Error', text: err.message || 'Failed to remove' });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          Personal Shortlist
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Saved Favorites
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Machinery and equipment you have saved for upcoming projects.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner size="md" label="Loading saved favorites..." />
      ) : favorites.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <Heart className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            No Favorites Saved Yet
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Click the heart icon on any equipment details page to bookmark it here for quick access.
          </p>
          <Link
            href="/equipment"
            className="inline-block px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-500"
          >
            Explore Equipment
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
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {favorites.map((fav) => {
                  const eq = fav.equipmentId;
                  if (!eq) return null;
                  return (
                    <tr
                      key={fav._id}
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
                              {eq.brand} • {eq.model}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">
                        {eq.category}
                      </td>

                      <td className="px-6 py-4 font-black text-slate-900 dark:text-white text-sm">
                        ${eq.rentalPrice}/{eq.rentalType?.toLowerCase()}
                      </td>

                      <td className="px-6 py-4 text-slate-500">
                        {eq.location}
                      </td>

                      <td className="px-6 py-4 text-right space-x-2">
                        <Link
                          href={`/equipment/${eq._id}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold text-white bg-slate-900 dark:bg-slate-800 hover:bg-brand-600 text-xs transition-colors"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>

                        <button
                          onClick={() => handleRemove(fav._id)}
                          className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                          title="Remove from Favorites"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
