'use client';

import React, { useState } from 'react';
import { Equipment } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import Swal from 'sweetalert2';
import { X, Calendar, MapPin, Phone, FileText, CheckCircle, ArrowRight, Shield } from 'lucide-react';

interface BookingModalProps {
  equipment: Equipment;
  isOpen: boolean;
  onClose: () => void;
  onProceedToPayment: (booking: any) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  equipment,
  isOpen,
  onClose,
  onProceedToPayment,
}) => {
  const { user } = useAuth();

  const [rentalStartDate, setRentalStartDate] = useState('');
  const [rentalEndDate, setRentalEndDate] = useState('');
  const [requiredQuantity, setRequiredQuantity] = useState(1);
  const [contactNumber, setContactNumber] = useState(user?.phone || '');
  const [deliveryAddress, setDeliveryAddress] = useState(user?.address || '');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  // Calculate rental duration in days
  const calculateDuration = (): number => {
    if (!rentalStartDate || !rentalEndDate) return 1;
    const start = new Date(rentalStartDate).getTime();
    const end = new Date(rentalEndDate).getTime();
    if (end <= start) return 1;
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return Math.max(1, diff);
  };

  const durationDays = calculateDuration();

  // Multiplier depending on rentalType
  let multiplier = durationDays;
  if (equipment.rentalType === 'Weekly') {
    multiplier = Math.ceil(durationDays / 7);
  } else if (equipment.rentalType === 'Monthly') {
    multiplier = Math.ceil(durationDays / 30);
  }

  const totalAmount = equipment.rentalPrice * multiplier * requiredQuantity;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!rentalStartDate || !rentalEndDate) {
      Swal.fire({ icon: 'warning', title: 'Dates Required', text: 'Please select both start and end rental dates.' });
      return;
    }

    if (new Date(rentalEndDate) < new Date(rentalStartDate)) {
      Swal.fire({ icon: 'error', title: 'Invalid Dates', text: 'Rental end date cannot be earlier than start date.' });
      return;
    }

    if (requiredQuantity > equipment.availableQuantity) {
      Swal.fire({
        icon: 'error',
        title: 'Stock Exceeded',
        text: `Only ${equipment.availableQuantity} units available right now.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        equipmentId: equipment._id,
        rentalStartDate,
        rentalEndDate,
        requiredQuantity,
        contactNumber,
        deliveryAddress,
        additionalNotes,
      };

      const res = await api.createBooking(payload);

      if (res.success && res.booking) {
        onProceedToPayment(res.booking);
      } else {
        // Fallback for local simulation
        const mockBooking = {
          _id: 'b-mock-' + Date.now(),
          customerId: user?.id || 'u-customer',
          customerName: user?.name || 'Valued Customer',
          customerEmail: user?.email || 'customer@gearflow.com',
          contactNumber,
          deliveryAddress,
          additionalNotes,
          equipmentId: equipment._id,
          equipmentName: equipment.name,
          equipmentImage: equipment.image,
          category: equipment.category,
          rentalPrice: equipment.rentalPrice,
          rentalType: equipment.rentalType,
          ownerId: equipment.ownerId,
          ownerName: equipment.ownerName,
          ownerEmail: equipment.ownerEmail,
          rentalStartDate,
          rentalEndDate,
          rentalDuration: durationDays,
          requiredQuantity,
          totalAmount,
          paymentStatus: 'Pending',
          bookingStatus: 'Pending',
          createdAt: new Date().toISOString(),
        };
        if (typeof window !== 'undefined') {
          const existing = JSON.parse(localStorage.getItem('gearflow_local_bookings') || '[]');
          localStorage.setItem('gearflow_local_bookings', JSON.stringify([mockBooking, ...existing]));
        }
        onProceedToPayment(mockBooking);
      }
    } catch (err: any) {
      Swal.fire({ icon: 'error', title: 'Booking Error', text: err.message || 'Failed to submit booking.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Reserve Equipment
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {equipment.name} • ${equipment.rentalPrice}/{equipment.rentalType.toLowerCase()}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Dates Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-brand-500" />
                Rental Start Date
              </label>
              <input
                type="date"
                required
                min={new Date().toISOString().split('T')[0]}
                value={rentalStartDate}
                onChange={(e) => setRentalStartDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-brand-500" />
                Rental End Date
              </label>
              <input
                type="date"
                required
                min={rentalStartDate || new Date().toISOString().split('T')[0]}
                value={rentalEndDate}
                onChange={(e) => setRentalEndDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>
          </div>

          {/* Required Quantity & Contact Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5">
                Required Units (Max {equipment.availableQuantity})
              </label>
              <input
                type="number"
                min={1}
                max={equipment.availableQuantity}
                value={requiredQuantity}
                onChange={(e) => setRequiredQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-brand-500" />
                Contact Phone
              </label>
              <input
                type="text"
                required
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>
          </div>

          {/* Delivery Address */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-brand-500" />
              Delivery / Job Site Address
            </label>
            <input
              type="text"
              required
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>

          {/* Additional Notes */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-brand-500" />
              Additional Rental Notes (Optional)
            </label>
            <textarea
              rows={2}
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none"
            />
          </div>

          {/* Total Calculation Card */}
          <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 flex items-center justify-between">
            <div>
              <span className="text-xs text-amber-800 dark:text-amber-300 font-semibold block">
                Estimated Duration: {durationDays} Day(s) • {requiredQuantity} Unit(s)
              </span>
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                Total: ${totalAmount}
              </span>
            </div>
            <div className="text-right text-xs text-amber-700 dark:text-amber-400 font-medium">
              <Shield className="w-4 h-4 inline mr-1 text-emerald-500" />
              Stripe Secure Escrow
            </div>
          </div>

          {/* Footer Submit */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-brand-600 to-amber-500 hover:from-brand-500 hover:to-amber-400 shadow-md shadow-brand-500/25 active:scale-95 transition-all disabled:opacity-50"
            >
              <span>{submitting ? 'Calculating...' : 'Proceed to Stripe Payment'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
