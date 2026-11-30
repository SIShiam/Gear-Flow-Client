'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Equipment } from '../../types';
import { api } from '../../services/api';
import EquipmentCard from '../../components/equipment/EquipmentCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  PackageOpen,
  ArrowLeft,
  ArrowRight,
  X,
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
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-black/50 dark:text-white/50">
        <Link href="/" className="hover:text-black dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-black dark:text-white font-medium">
          {category === 'All' ? 'All Equipment' : category}
        </span>
      </nav>

      {/* 2-Column SHOP.CO Catalog Layout */}
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
        {/* Left Sidebar Filter Panel */}
        <aside
          className={`${
            mobileFiltersOpen ? 'block' : 'hidden'
          } lg:block w-full lg:w-[295px] shrink-0 rounded-[20px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#161618] p-6 space-y-6`}
        >
          <div className="flex items-center justify-between pb-4 border-b border-black/10 dark:border-white/10">
            <h2 className="text-lg font-bold text-black dark:text-white">Filters</h2>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-black/40 dark:text-white/40 hidden lg:block" />
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="lg:hidden p-1 rounded-full hover:bg-[#F0F0F0] dark:hover:bg-white/10"
                aria-label="Close filters"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Categories List */}
          <div className="space-y-3 pb-5 border-b border-black/10 dark:border-white/10">
            <h3 className="text-sm font-bold text-black dark:text-white">Category</h3>
            <div className="space-y-1.5">
              {categories.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      setPage(1);
                    }}
                    className={`w-full flex items-center justify-between py-1.5 text-sm transition-colors text-left ${
                      active
                        ? 'text-black dark:text-white font-bold'
                        : 'text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white'
                    }`}
                  >
                    <span className="truncate">{cat}</span>
                    <ChevronRight className="w-4 h-4 shrink-0 opacity-50" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-3 pb-5 border-b border-black/10 dark:border-white/10">
            <h3 className="text-sm font-bold text-black dark:text-white">Price Range ($)</h3>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="text-[11px] text-black/50 dark:text-white/50 block mb-1">
                  Min
                </label>
                <input
                  type="number"
                  placeholder="0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full py-2 px-3 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black dark:text-white text-xs outline-none focus:ring-2 focus:ring-black/15"
                />
              </div>
              <div>
                <label className="text-[11px] text-black/50 dark:text-white/50 block mb-1">
                  Max
                </label>
                <input
                  type="number"
                  placeholder="1000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full py-2 px-3 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black dark:text-white text-xs outline-none focus:ring-2 focus:ring-black/15"
                />
              </div>
            </div>
          </div>

          {/* Rental Type Pills */}
          <div className="space-y-3 pb-5 border-b border-black/10 dark:border-white/10">
            <h3 className="text-sm font-bold text-black dark:text-white">Rental Period</h3>
            <div className="flex flex-wrap gap-2">
              {['All', 'Daily', 'Weekly', 'Monthly'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setRentalType(type);
                    setPage(1);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                    rentalType === type
                      ? 'bg-black text-white dark:bg-white dark:text-black'
                      : 'bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black/70 dark:text-white/70 hover:bg-black/10 dark:hover:bg-white/10'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div className="space-y-3 pb-2">
            <h3 className="text-sm font-bold text-black dark:text-white">Availability</h3>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'All Stock', value: 'all' },
                { label: 'In Stock Only', value: 'available' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setAvailability(opt.value);
                    setPage(1);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                    availability === opt.value
                      ? 'bg-black text-white dark:bg-white dark:text-black'
                      : 'bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black/70 dark:text-white/70 hover:bg-black/10 dark:hover:bg-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Apply & Reset Actions */}
          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                setPage(1);
                fetchEquipment();
                setMobileFiltersOpen(false);
              }}
              className="w-full py-3 rounded-full text-sm font-semibold text-white bg-black hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90 transition-colors"
            >
              Apply Filter
            </button>
            <button
              type="button"
              onClick={handleResetFilters}
              className="w-full py-2.5 rounded-full text-xs font-semibold border border-black/15 dark:border-white/15 text-black/70 dark:text-white/70 hover:bg-[#F0F0F0] dark:hover:bg-white/10 flex items-center justify-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All</span>
            </button>
          </div>
        </aside>

        {/* Right Main Catalog Area */}
        <div className="flex-1 min-w-0 w-full space-y-6">
          {/* Top Header + Sort + Mobile Filter Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-black dark:text-white">
                {category === 'All' ? 'All Equipment' : category}
              </h1>
              <p className="text-xs sm:text-sm text-black/55 dark:text-white/55 mt-0.5">
                Showing {equipmentList.length} of {totalItems} verified equipment
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-xs font-semibold text-black dark:text-white"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>

              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <span className="text-black/55 dark:text-white/55 hidden sm:inline">Sort by:</span>
                <select
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setPage(1);
                  }}
                  className="py-2.5 px-4 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black dark:text-white text-xs sm:text-sm font-medium outline-none cursor-pointer"
                >
                  <option value="recently-added">Recently Added</option>
                  <option value="price-low-to-high">Price: Low to High</option>
                  <option value="price-high-to-low">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2.5">
            <div className="relative flex-grow">
              <Search className="w-4 h-4 text-black/40 dark:text-white/40 absolute left-4 top-3.5" />
              <input
                type="text"
                placeholder="Search by equipment name, brand, or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-full bg-[#F0F0F0] dark:bg-[#1C1C1E] text-black dark:text-white text-sm outline-none focus:ring-2 focus:ring-black/15 dark:focus:ring-white/20"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-black hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90 transition-colors shrink-0"
            >
              Search
            </button>
          </form>

          {/* 3-Column Equipment Grid */}
          {loading ? (
            <div className="py-24 flex justify-center">
              <LoadingSpinner size="lg" label="Searching verified machinery..." />
            </div>
          ) : equipmentList.length === 0 ? (
            <div className="py-20 text-center space-y-4 rounded-[20px] border border-dashed border-black/15 dark:border-white/15 p-8">
              <PackageOpen className="w-12 h-12 mx-auto text-black/40 dark:text-white/40" />
              <h3 className="text-lg font-bold text-black dark:text-white">
                No equipment matched your filters
              </h3>
              <p className="text-xs text-black/55 dark:text-white/55 max-w-sm mx-auto">
                Try adjusting your search query, price parameters, or selecting &apos;All&apos; categories.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2.5 rounded-full text-xs font-semibold text-white bg-black dark:bg-white dark:text-black"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {equipmentList.map((item, idx) => (
                <EquipmentCard key={item._id} equipment={item} index={idx} />
              ))}
            </div>
          )}

          {/* SHOP.CO Style Pagination */}
          {totalPages > 1 && (
            <div className="pt-6 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-black/10 dark:border-white/15 text-xs sm:text-sm font-medium disabled:opacity-40 hover:bg-[#F0F0F0] dark:hover:bg-white/10 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-1">
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`w-9 h-9 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                      page === i + 1
                        ? 'bg-[#F0F0F0] dark:bg-white/15 text-black dark:text-white font-bold'
                        : 'text-black/50 dark:text-white/50 hover:bg-[#F0F0F0] dark:hover:bg-white/10'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <button
                disabled={page >= totalPages}
                onClick={() => setPage(page + 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-black/10 dark:border-white/15 text-xs sm:text-sm font-medium disabled:opacity-40 hover:bg-[#F0F0F0] dark:hover:bg-white/10 transition-colors"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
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
