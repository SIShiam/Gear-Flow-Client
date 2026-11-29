'use client';

import React, { useEffect, useState } from 'react';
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
  Tag,
  Shield,
  Heart,
  Calendar,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Share2,
  FileCheck,
  User,
  Phone,
  Mail,
  Zap,
} from 'lucide-react';
import Link from 'next/link';

export default function EquipmentDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [equipment, setEquipment] = useState<Equipment | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);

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

        // Check if item is already in user favorites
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
        <h2 className="text-2xl font-bold">Equipment not found</h2>
        <Link href="/equipment" className="text-brand-500 font-bold hover:underline">
          Return to Equipment Catalog
        </Link>
      </div>
    );
  }

  const isAvailable = equipment.availableQuantity > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Breadcrumb Back Button */}
      <div className="flex items-center justify-between">
        <Link
          href="/equipment"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Equipment</span>
        </Link>

        {/* Favorite & Share Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleFavorite}
            disabled={favoriteLoading}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold border transition-all ${
              isFavorite
                ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400'
                : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span>{isFavorite ? 'Saved in Favorites' : 'Add to Favorites'}</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Details Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Image & Specifications */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Showcase Image */}
          <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 shadow-lg">
            <img
              src={equipment.image}
              alt={equipment.name}
              className="w-full h-64 sm:h-[400px] lg:h-[460px] object-cover object-center"
            />
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 backdrop-blur-md shadow-md">
                <Tag className="w-3.5 h-3.5 text-brand-500" />
                {equipment.category}
              </span>
            </div>
            <div className="absolute top-4 right-4">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-md ${
                  isAvailable ? 'bg-emerald-500' : 'bg-rose-500'
                }`}
              >
                {isAvailable ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                {isAvailable ? `In Stock (${equipment.availableQuantity})` : 'Currently Unavailable'}
              </span>
            </div>
          </div>

          {/* Detailed Specs Grid */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Equipment Technical Specifications
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-slate-400 block font-semibold">Brand</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-sm mt-0.5 block truncate">
                  {equipment.brand || 'Enterprise'}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-slate-400 block font-semibold">Model</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-sm mt-0.5 block truncate">
                  {equipment.model || 'Standard'}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-slate-400 block font-semibold">Condition</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400 text-sm mt-0.5 block truncate">
                  {equipment.condition || 'Excellent'}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-slate-400 block font-semibold">Location</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-sm mt-0.5 block truncate">
                  {equipment.location}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Equipment Overview & Capability
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {equipment.description}
            </p>
          </div>

          {/* Rental Terms and Conditions */}
          <div className="p-6 rounded-3xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/60 space-y-3">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold text-sm">
              <FileCheck className="w-4 h-4 text-amber-500" />
              <span>Rental Terms & Conditions</span>
            </div>
            <p className="text-xs text-amber-950/80 dark:text-amber-200/80 leading-relaxed">
              {equipment.terms ||
                'Valid commercial license or state ID required at physical handover. Renter is liable for any damages beyond normal operational wear and tear.'}
            </p>
          </div>
        </div>

        {/* Right Column: Pricing, Booking Card, Owner Card */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
          {/* Reservation Box */}
          <div className="p-6 rounded-xl bg-white dark:bg-[#19191b] border border-black/[0.08] dark:border-white/[0.08] space-y-5">
            <div>
              <span className="text-xs font-medium text-[#737373] dark:text-[#85858b]">
                Rental rate
              </span>
              <div className="text-3xl font-semibold text-[#171717] dark:text-[#ededed] mt-1 tabular-nums">
                ${equipment.rentalPrice}
                <span className="text-sm font-normal text-[#737373] dark:text-[#85858b]">
                  /{equipment.rentalType.toLowerCase()}
                </span>
              </div>
            </div>

            <div className="space-y-3 py-3 border-y border-black/[0.06] dark:border-white/[0.06] text-xs">
              <div className="flex justify-between items-center">
                <span className="text-[#737373] dark:text-[#85858b]">Fleet availability</span>
                <span className="font-medium text-[#171717] dark:text-[#ededed] tabular-nums">
                  {equipment.availableQuantity} unit(s)
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#737373] dark:text-[#85858b]">Escrow security</span>
                <span className="font-medium text-[#16a34a] dark:text-[#4cc38a]">
                  Stripe protected
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#737373] dark:text-[#85858b]">Pick-up / Delivery</span>
                <span className="font-medium text-[#171717] dark:text-[#ededed]">
                  {equipment.location}
                </span>
              </div>
            </div>

            {/* Book Now Button */}
            <button
              onClick={() => setBookingModalOpen(true)}
              disabled={!isAvailable}
              className="w-full py-3 rounded-lg text-sm font-medium text-white bg-[#171717] hover:bg-[#262626] dark:bg-[#ededed] dark:text-[#171717] dark:hover:bg-white transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <span>{isAvailable ? 'Book this equipment' : 'Out of stock'}</span>
            </button>
          </div>

          {/* Owner Profile Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Equipment Owner Information
            </span>

            <div className="flex items-center gap-3">
              <img
                src={equipment.ownerPhoto || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'}
                alt={equipment.ownerName}
                className="w-12 h-12 rounded-2xl object-cover border border-brand-500/30"
              />
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {equipment.ownerName}
                </h4>
                <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <Shield className="w-3 h-3" />
                  Verified Fleet Partner
                </div>
              </div>
            </div>

            <div className="pt-2 space-y-2 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-500" />
                <span>{equipment.ownerEmail}</span>
              </div>
              {equipment.ownerPhone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-brand-500" />
                  <span>{equipment.ownerPhone}</span>
                </div>
              )}
            </div>
          </div>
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
