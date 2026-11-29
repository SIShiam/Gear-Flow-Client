'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Equipment } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { MapPin, Tag, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface EquipmentCardProps {
  equipment: Equipment;
  index?: number;
}

export const EquipmentCard: React.FC<EquipmentCardProps> = ({ equipment, index = 0 }) => {
  const { user } = useAuth();
  const router = useRouter();

  const handleDetailsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      router.push(`/login?redirect=/equipment/${equipment._id}`);
    } else {
      router.push(`/equipment/${equipment._id}`);
    }
  };

  const isAvailable = equipment.availableQuantity > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group flex flex-col h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-brand-500/10 hover:border-brand-500/40 transition-all duration-300"
    >
      {/* Image Container with Uniform Aspect Ratio */}
      <div className="relative w-full h-56 bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <img
          src={equipment.image}
          alt={equipment.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Category Pill */}
        <div className="absolute top-3.5 left-3.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 backdrop-blur-md shadow-sm border border-slate-200/60 dark:border-slate-700/60">
            <Tag className="w-3 h-3 text-brand-500" />
            {equipment.category}
          </span>
        </div>

        {/* Availability Badge */}
        <div className="absolute top-3.5 right-3.5">
          {isAvailable ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-md">
              <CheckCircle2 className="w-3 h-3" />
              In Stock ({equipment.availableQuantity})
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500 text-white shadow-md">
              <AlertCircle className="w-3 h-3" />
              Rented Out
            </span>
          )}
        </div>
      </div>

      {/* Card Content - Flex column to fill equal height */}
      <div className="flex flex-col flex-grow p-5 justify-between space-y-4">
        <div>
          {/* Location */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500 mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-brand-500" />
            <span className="truncate">{equipment.location}</span>
          </div>

          {/* Title */}
          <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
            {equipment.name}
          </h3>

          {/* Subtitle / Model & Brand */}
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
            {equipment.brand} • {equipment.model}
          </p>
        </div>

        {/* Pricing and Action Button */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
          <div>
            <div className="text-xs text-slate-400 dark:text-slate-500 font-medium">Rental Rate</div>
            <div className="text-lg font-black text-slate-900 dark:text-white">
              ${equipment.rentalPrice}
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                /{equipment.rentalType.toLowerCase()}
              </span>
            </div>
          </div>

          <button
            onClick={handleDetailsClick}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-brand-600 dark:bg-slate-800 dark:hover:bg-brand-500 transition-all shadow-sm active:scale-95"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default EquipmentCard;
