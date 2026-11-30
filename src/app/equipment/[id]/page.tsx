'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Equipment } from '../../../types';
import { api } from '../../../services/api';
import { useAuth } from '../../../context/AuthContext';
import BookingModal from '../../../components/equipment/BookingModal';
import StripeCheckoutModal from '../../../components/equipment/StripeCheckoutModal';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import Swal from 'sweetalert2';
import {
  MapPin,
  Shield,
  Heart,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  FileCheck,
  Phone,
  Mail,
  Star,
} from 'lucide-react';

export default function EquipmentDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [equipment, setEquipment] = useState<Equipment | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'terms' | 'owner'>('details');

  // Modals state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [stripeModalOpen, setStripeModalOpen] = useState(false);
  const [activeBooking, setActiveBooking] = useState<any>(null);

  // Authentication check (prevents redirect while auth is loading)
  useEffect(() => {
    if (!authLoading && !user) {
      router.push(`/login?redirect=/equipment/${id}`);
    }
  }, [authLoading, user, id, router]);

  // Load equipment details
  useEffect(() => {
    const loadEquipment = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const data = await api.getEquipmentById(id);
        setEquipment(data);

        if (user) {
          const favs = await api.getMyFavorites();
          const exists = favs.some((f) => f.equipmentId && f.equipmentId._id === id);
          setIsFavorite(exists);
        }
      } catch (err) {
        console.error('Error loading equipment:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      loadEquipment();
    }
  }, [id, user]);

  const toggleFavorite = async () => {
    if (!equipment) return;
    setFavoriteLoading(true);
    try {
      if (isFavorite) {
        await api.removeFavorite(equipment._id);
        setIsFavorite(false);
        Swal.fire({
          icon: 'info',
          title: 'Removed from Favorites',
          timer: 1500,
          showConfirmButton: false,
        });
      } else {
        await api.addToFavorites(equipment._id);
        setIsFavorite(true);
        Swal.fire({
          icon: 'success',
          title: 'Added to Favorites!',
          text: 'Saved to your Customer Dashboard.',
          timer: 1500,
          showConfirmButton: false,
        });
      }
    } catch (err: any) {
      Swal.fire({ icon: 'error', title: 'Error', text: err.message || 'Could not update favorites' });
    } finally {
      setFavoriteLoading(false);
    }
  };

  const handleProceedToPayment = (createdBooking: any) => {
    setBookingModalOpen(false);
    setActiveBooking(createdBooking);
    setStripeModalOpen(true);
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <LoadingSpinner size="lg" label="Loading equipment specifications..." />
      </div>
    );
  }

  if (!equipment) {
    return (
      <div className="max-w-3xl mx-auto py-20 text-center space-y-4 px-4">
        <h2 className="font-display text-2xl font-black uppercase">Equipment not found</h2>
        <Link
          href="/equipment"
          className="inline-flex px-6 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black text-sm font-semibold"
        >
          Return to Equipment Catalog
        </Link>
      </div>
    );
  }

  const isAvailable = equipment.availableQuantity > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-12">
      {/* Breadcrumb (SHOP.CO Style) */}
      <nav className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-black/50 dark:text-white/50">
        <Link href="/" className="hover:text-black dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/equipment" className="hover:text-black dark:hover:text-white transition-colors">
          Equipment
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          href={`/equipment?category=${encodeURIComponent(equipment.category)}`}
          className="hover:text-black dark:hover:text-white transition-colors"
        >
          {equipment.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-black dark:text-white font-medium truncate max-w-[200px] sm:max-w-none">
          {equipment.name}
        </span>
      </nav>

      {/* Main 2-Column Product Hero (SHOP.CO Product Detail Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Showcase Image */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative rounded-[20px] overflow-hidden bg-[#F0EEED] dark:bg-[#1C1C1E]">
            <img
              src={equipment.image}
              alt={equipment.name}
              className="w-full h-[340px] sm:h-[460px] object-cover object-center"
            />
            <div className="absolute top-4 right-4">
              <span
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-sm ${
                  isAvailable
                    ? 'bg-white/95 dark:bg-black/85 text-black dark:text-white'
                    : 'bg-rose-500 text-white'
                }`}
              >
                {isAvailable ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5" />
                )}
                {isAvailable ? `In Stock (${equipment.availableQuantity})` : 'Out of Stock'}
              </span>
            </div>
          </div>

          {/* Technical Spec Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-[16px] bg-[#F0EEED] dark:bg-[#1C1C1E]">
              <span className="text-[11px] font-medium text-black/50 dark:text-white/50 block">
                Brand
              </span>
              <span className="text-sm font-bold text-black dark:text-white truncate block mt-0.5">
                {equipment.brand || 'Enterprise'}
              </span>
            </div>
            <div className="p-3.5 rounded-[16px] bg-[#F0EEED] dark:bg-[#1C1C1E]">
              <span className="text-[11px] font-medium text-black/50 dark:text-white/50 block">
                Model
              </span>
              <span className="text-sm font-bold text-black dark:text-white truncate block mt-0.5">
                {equipment.model || 'Standard'}
              </span>
            </div>
            <div className="p-3.5 rounded-[16px] bg-[#F0EEED] dark:bg-[#1C1C1E]">
              <span className="text-[11px] font-medium text-black/50 dark:text-white/50 block">
                Condition
              </span>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 truncate block mt-0.5">
                {equipment.condition || 'Excellent'}
              </span>
            </div>
            <div className="p-3.5 rounded-[16px] bg-[#F0EEED] dark:bg-[#1C1C1E]">
              <span className="text-[11px] font-medium text-black/50 dark:text-white/50 block">
                Location
              </span>
              <span className="text-sm font-bold text-black dark:text-white truncate block mt-0.5">
                {equipment.location}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Title, Rating, Price, Specs, Booking CTA */}
        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-black/50 dark:text-white/50">
              {equipment.category}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-black uppercase tracking-tight text-black dark:text-white leading-[1.08]">
              {equipment.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-medium text-black dark:text-white">
                4.9<span className="text-black/45 dark:text-white/45">/5</span>
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2 pt-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-black dark:text-white">
                ${equipment.rentalPrice}
              </span>
              <span className="text-sm font-medium text-black/50 dark:text-white/50">
                / {equipment.rentalType.toLowerCase()}
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-black/65 dark:text-white/65 leading-relaxed">
            {equipment.description}
          </p>

          <hr className="border-black/10 dark:border-white/10" />

          {/* Quick Rental Summary */}
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-black/60 dark:text-white/60">Available Quantity</span>
              <span className="font-bold text-black dark:text-white">
                {equipment.availableQuantity} Unit(s)
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-black/60 dark:text-white/60">Pick-up / Delivery Location</span>
              <span className="font-bold text-black dark:text-white inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {equipment.location}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-black/60 dark:text-white/60">Payment Protection</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                Stripe Verified Checkout
              </span>
            </div>
          </div>

          <hr className="border-black/10 dark:border-white/10" />

          {/* Primary Action Row: Book Now Pill + Favorite Heart Pill */}
          <div className="flex items-center gap-3 pt-1">
            <button
              onClick={() => setBookingModalOpen(true)}
              disabled={!isAvailable}
              className="flex-1 py-4 px-8 rounded-full font-semibold text-white bg-black hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90 transition-colors disabled:opacity-50 text-sm sm:text-base"
            >
              {isAvailable ? 'Book Now' : 'Currently Unavailable'}
            </button>

            <button
              type="button"
              onClick={toggleFavorite}
              disabled={favoriteLoading}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              className={`p-4 rounded-full border transition-colors ${
                isFavorite
                  ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400'
                  : 'border-black/15 dark:border-white/20 text-black dark:text-white hover:bg-[#F0F0F0] dark:hover:bg-white/10'
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* SHOP.CO 3-Tab Information Section */}
      <div className="pt-4">
        <div className="grid grid-cols-3 border-b border-black/10 dark:border-white/10">
          {[
            { key: 'details', label: 'Equipment Details' },
            { key: 'terms', label: 'Rental Terms' },
            { key: 'owner', label: 'Owner Information' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key as any)}
              className={`pb-4 text-xs sm:text-base font-medium transition-colors border-b-2 -mb-[1px] ${
                activeTab === tab.key
                  ? 'border-black dark:border-white text-black dark:text-white font-semibold'
                  : 'border-transparent text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="py-8">
          {activeTab === 'details' && (
            <div className="p-6 sm:p-8 rounded-[20px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#161618] space-y-4">
              <h3 className="text-lg font-bold text-black dark:text-white">
                Overview &amp; Technical Capability
              </h3>
              <p className="text-sm text-black/70 dark:text-white/70 leading-relaxed whitespace-pre-line">
                {equipment.description}
              </p>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="p-6 sm:p-8 rounded-[20px] border border-black/10 dark:border-white/10 bg-[#F2F0F1] dark:bg-[#161618] space-y-3">
              <div className="flex items-center gap-2 text-black dark:text-white font-bold text-base">
                <FileCheck className="w-5 h-5" />
                <span>Rental Terms &amp; Conditions</span>
              </div>
              <p className="text-sm text-black/70 dark:text-white/70 leading-relaxed">
                {equipment.terms ||
                  'Valid commercial license or state ID required at physical handover. Renter is liable for any damages beyond normal operational wear and tear.'}
              </p>
            </div>
          )}

          {activeTab === 'owner' && (
            <div className="p-6 sm:p-8 rounded-[20px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#161618] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <img
                  src={equipment.ownerPhoto || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'}
                  alt={equipment.ownerName}
                  className="w-16 h-16 rounded-full object-cover border border-black/10 dark:border-white/15"
                />
                <div>
                  <h4 className="text-base font-bold text-black dark:text-white">
                    {equipment.ownerName}
                  </h4>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
                    <Shield className="w-3.5 h-3.5" />
                    Verified Fleet Partner
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-sm text-black/70 dark:text-white/70">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-black dark:text-white" />
                  <span>{equipment.ownerEmail}</span>
                </div>
                {equipment.ownerPhone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-black dark:text-white" />
                    <span>{equipment.ownerPhone}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Booking Form Modal */}
      <BookingModal
        equipment={equipment}
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        onProceedToPayment={handleProceedToPayment}
      />

      {/* Stripe Payment Modal */}
      <StripeCheckoutModal
        booking={activeBooking}
        isOpen={stripeModalOpen}
        onClose={() => setStripeModalOpen(false)}
      />
    </div>
  );
}
