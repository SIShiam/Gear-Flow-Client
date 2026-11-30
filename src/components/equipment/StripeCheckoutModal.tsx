'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../../services/api';
import confetti from 'canvas-confetti';
import Swal from 'sweetalert2';
import { CreditCard, Lock, ShieldCheck, CheckCircle2, X } from 'lucide-react';

interface StripeCheckoutModalProps {
  booking: any;
  isOpen: boolean;
  onClose: () => void;
}

export const StripeCheckoutModal: React.FC<StripeCheckoutModalProps> = ({
  booking,
  isOpen,
  onClose,
}) => {
  const router = useRouter();
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');
  const [cardName, setCardName] = useState(booking?.customerName || 'Test Cardholder');
  const [processing, setProcessing] = useState(false);

  if (!isOpen || !booking) return null;

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    try {
      // 1. Trigger Stripe Payment Intent creation
      await api.createPaymentIntent(booking._id);

      // 2. Simulate processing delay
      await new Promise((r) => setTimeout(r, 1200));

      // 3. Confirm payment with transaction record
      const generatedTxId = `TXN_STRIPE_${Date.now()}_${Math.random().toString(36).substring(7).toUpperCase()}`;
      await api.confirmPayment(booking._id, generatedTxId);

      // Update local fallback booking if present so it appears as Paid/Confirmed in Dashboard
      if (typeof window !== 'undefined') {
        const localBookings = JSON.parse(localStorage.getItem('gearflow_local_bookings') || '[]');
        const idx = localBookings.findIndex((b: any) => b._id === booking._id);
        if (idx !== -1) {
          localBookings[idx] = {
            ...localBookings[idx],
            paymentStatus: 'Paid',
            bookingStatus: 'Confirmed',
            transactionId: generatedTxId,
          };
          localStorage.setItem('gearflow_local_bookings', JSON.stringify(localBookings));
        }
      }

      // 4. Trigger confetti explosion
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
      });

      Swal.fire({
        icon: 'success',
        title: 'Payment Confirmed!',
        text: `Transaction ID: ${generatedTxId}. Your equipment booking has been reserved.`,
        timer: 2000,
        showConfirmButton: false,
      });

      onClose();
      router.push(`/payment/success?bookingId=${booking._id}&txId=${generatedTxId}&amount=${booking.totalAmount}`);
    } catch (err: any) {
      Swal.fire({
        icon: 'error',
        title: 'Payment Error',
        text: err.message || 'Payment processing failed. Please check your card.',
      });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        {/* Header with Stripe Branding */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/30 flex items-center justify-center border border-indigo-400/30">
              <CreditCard className="w-4 h-4 text-indigo-300" />
            </div>
            <div>
              <h3 className="font-bold text-sm tracking-tight">Stripe Secure Checkout</h3>
              <p className="text-[10px] text-slate-300 flex items-center gap-1">
                <Lock className="w-3 h-3 text-emerald-400" /> 256-Bit TLS End-to-End Encryption
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Payment Summary */}
        <div className="p-6 space-y-5">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
            <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span>Rental Booking</span>
              <span>{booking.rentalDuration} Day(s)</span>
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {booking.equipmentName}
            </div>
            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
              <span className="text-xs font-semibold text-slate-500">Amount to Pay</span>
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                ${booking.totalAmount?.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Card Form */}
          <form onSubmit={handlePayment} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1">
                Cardholder Name
              </label>
              <input
                type="text"
                required
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1">
                Card Information (Stripe Test Card Pre-filled)
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full px-4 py-2.5 pl-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
                />
                <CreditCard className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1">
                  Expiry Date
                </label>
                <input
                  type="text"
                  required
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300 mb-1">
                  CVC / CVV
                </label>
                <input
                  type="text"
                  required
                  value={cardCvc}
                  onChange={(e) => setCardCvc(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full mt-2 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-700 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-60"
            >
              <Lock className="w-4 h-4" />
              <span>
                {processing
                  ? 'Authorizing with Stripe...'
                  : `Pay $${booking.totalAmount?.toLocaleString()} Now`}
              </span>
            </button>
          </form>

          <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 dark:text-slate-500 pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Funds held in escrow until rental confirmation</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StripeCheckoutModal;
