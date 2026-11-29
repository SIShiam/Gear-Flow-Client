'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Equipment } from '../../types';
import { api } from '../../services/api';
import EquipmentCard from '../../components/equipment/EquipmentCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import {
  Search,
  Filter,
  SlidersHorizontal,
  RotateCcw,
  Tag,
  ChevronLeft,
  ChevronRight,
  PackageOpen,
} from 'lucide-react';

function AllEquipmentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // State for filters and search
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [rentalType, setRentalType] = useState(searchParams.get('rentalType') || 'All');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [availability, setAvailability] = useState(searchParams.get('availability') || 'all');
  const [sort, setSort] = useState(searchParams.get('sort') || 'recently-added');
  const [page, setPage] = useState(1);
  const [limit] = useState(9); // 3x3 3-column grid

  // Data state
  const [equipmentList, setEquipmentList] = useState<Equipment[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const categories = [
    'All',
    'Construction Equipment',
    'Photography Equipment',
    'Vehicles & Transportation',
    'Agriculture Equipment',
    'Electronics',
    'Event Equipment',
  ];

  // Fetch equipment with server-side query params (Challenge 1)
  const fetchEquipment = async () => {
    setLoading(true);
    try {
      const queryParams: Record<string, any> = {
        page,
        limit,
        sort,
      };

      if (search.trim()) queryParams.search = search.trim();
      if (category && category !== 'All') queryParams.category = category;
      if (rentalType && rentalType !== 'All') queryParams.rentalType = rentalType;
      if (minPrice) queryParams.minPrice = minPrice;
      if (maxPrice) queryParams.maxPrice = maxPrice;
      if (availability && availability !== 'all') queryParams.availability = availability;

      const res = await api.getAllEquipment(queryParams);
      setEquipmentList(res.data);
      setTotalItems(res.total);
      setTotalPages(res.totalPages);
    } catch (err) {
      console.error('Failed to load equipment:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, [category, rentalType, availability, sort, page]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchEquipment();
  };

  const handleResetFilters = () => {
    setSearch('');
    setCategory('All');
    setRentalType('All');
    setMinPrice('');
    setMaxPrice('');
    setAvailability('all');
    setSort('recently-added');
    setPage(1);
    router.push('/equipment');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-1.5">
        <span className="text-xs font-medium text-[#737373] dark:text-[#85858b] block">
          Verified fleet
        </span>
        <h1 className="text-2xl sm:text-3xl font-medium text-[#171717] dark:text-[#ededed] tracking-tight">
          All equipment catalog
        </h1>
        <p className="text-sm text-[#525252] dark:text-[#a1a1a6] tabular-nums">
          {totalItems} industrial, creative, and agricultural machines available for rent
        </p>
      </div>

      {/* Search & Filter Bar (Challenge 1) */}
      <div className="p-5 rounded-xl bg-white dark:bg-[#19191b] border border-black/[0.08] dark:border-white/[0.08] space-y-4">
        {/* Top search & sorting row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Search Box */}
          <form onSubmit={handleSearchSubmit} className="md:col-span-8 flex items-center gap-2">
            <div className="relative flex-grow">
              <Search className="w-4 h-4 text-[#737373] dark:text-[#85858b] absolute left-3.5 top-3" strokeWidth={1.5} />
              <input
                type="text"
                placeholder="Search by name, brand, or location"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#f4f4f5] dark:bg-[#232325] text-[#171717] dark:text-[#ededed] text-sm outline-none focus:ring-2 focus:ring-amber-500/40"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-[#171717] hover:bg-[#262626] dark:bg-[#ededed] dark:text-[#171717] dark:hover:bg-white transition-colors"
            >
              Search
            </button>
          </form>

          {/* Sort Dropdown */}
          <div className="md:col-span-4 flex items-center justify-end gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#737373] dark:text-[#85858b] shrink-0" strokeWidth={1.5} />
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              className="w-full py-2 px-3 rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#f4f4f5] dark:bg-[#232325] text-[#171717] dark:text-[#ededed] text-sm outline-none focus:ring-2 focus:ring-amber-500/40"
            >
              <option value="recently-added">Sort: Recently Added</option>
              <option value="price-low-to-high">Sort: Price Low to High</option>
              <option value="price-high-to-low">Sort: Price High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Pills Slider */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none">
          <Tag className="w-4 h-4 text-brand-500 shrink-0 ml-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                category === cat
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Secondary Filter Row: Rental Type, Price Range, Availability */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 items-center text-xs">
          {/* Rental Type */}
          <div>
            <label className="block font-semibold text-slate-500 mb-1">Rental Type</label>
            <select
              value={rentalType}
              onChange={(e) => {
                setRentalType(e.target.value);
                setPage(1);
              }}
              className="w-full py-1.5 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
            >
              <option value="All">All Types</option>
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
          </div>

          {/* Min Price */}
          <div>
            <label className="block font-semibold text-slate-500 mb-1">Min Price ($)</label>
            <input
              type="number"
              placeholder="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              onBlur={() => {
                setPage(1);
                fetchEquipment();
              }}
              className="w-full py-1.5 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
            />
          </div>

          {/* Max Price */}
          <div>
            <label className="block font-semibold text-slate-500 mb-1">Max Price ($)</label>
            <input
              type="number"
              placeholder="1000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              onBlur={() => {
                setPage(1);
                fetchEquipment();
              }}
              className="w-full py-1.5 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
            />
          </div>

          {/* Availability Filter */}
          <div>
            <label className="block font-semibold text-slate-500 mb-1">Stock Status</label>
            <select
              value={availability}
              onChange={(e) => {
                setAvailability(e.target.value);
                setPage(1);
              }}
              className="w-full py-1.5 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 outline-none"
            >
              <option value="all">All Availability</option>
              <option value="available">In Stock Only</option>
            </select>
          </div>

          {/* Reset Filters Button */}
          <div className="col-span-2 sm:col-span-4 lg:col-span-1 flex items-end">
            <button
              onClick={handleResetFilters}
              className="w-full py-2 px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center gap-1.5 font-bold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3-Column Equipment Grid Layout */}
      {loading ? (
        <div className="py-24 flex justify-center">
          <LoadingSpinner size="lg" label="Searching verified machinery..." />
        </div>
      ) : equipmentList.length === 0 ? (
        <div className="py-20 text-center space-y-4 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-8">
          <PackageOpen className="w-12 h-12 mx-auto text-slate-400" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            No equipment matched your filters
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search query, price parameters, or selecting 'All' categories.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-500"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {equipmentList.map((item, idx) => (
            <EquipmentCard key={item._id} equipment={item} index={idx} />
          ))}
        </div>
      )}

      {/* Pagination Controls (Bonus Requirement 1) */}
      {totalPages > 1 && (
        <div className="pt-8 flex items-center justify-center gap-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`w-9 h-9 rounded-xl text-xs font-bold transition-colors ${
                page === i + 1
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function AllEquipmentPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <LoadingSpinner size="lg" label="Loading equipment catalog..." />
        </div>
      }
    >
      <AllEquipmentContent />
    </Suspense>
  );
}
