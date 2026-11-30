'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Equipment } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { MapPin, ArrowRight, Star } from 'lucide-react';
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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index, 5) * 0.06 }}
      whileHover={{ y: -5 }}
      onClick={handleDetailsClick}
      className="group cursor-pointer flex flex-col h-full bg-white dark:bg-[#141416] rounded-[20px] transition-all"
    >
      {/* Rounded Soft Gray Image Container (#F0EEED) matching SHOP.CO */}
      <div className="relative w-full h-60 sm:h-64 rounded-[20px] bg-[#F0EEED] dark:bg-[#1C1C1E] overflow-hidden">
        <img
          src={equipment.image}
          alt={equipment.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Availability Pill Badge */}
        <div className="absolute top-3.5 right-3.5">
          {isAvailable ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/95 dark:bg-black/80 text-black dark:text-white backdrop-blur-sm shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Available ({equipment.availableQuantity})
            </span>
          ) : (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold bg-rose-500 text-white shadow-sm">
              Rented Out
            </span>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-col flex-grow pt-4 px-1 justify-between space-y-3">
        <div className="space-y-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-black/50 dark:text-white/50 block">
            {equipment.category}
          </span>

          <h3 className="text-base sm:text-lg font-bold text-black dark:text-white line-clamp-1 group-hover:underline">
            {equipment.name}
          </h3>

          {/* 5-Star Rating Row (SHOP.CO signature) */}
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="text-xs font-medium text-black/60 dark:text-white/60">
              4.9<span className="text-black/40 dark:text-white/40">/5</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-black/60 dark:text-white/60">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{equipment.location} • {equipment.brand}</span>
          </div>
        </div>

        {/* Pricing and Consistent Pill Action Button */}
        <div className="pt-2 flex items-center justify-between gap-3">
          <div className="text-xl sm:text-2xl font-extrabold text-black dark:text-white tracking-tight">
            ${equipment.rentalPrice}
            <span className="text-xs font-medium text-black/50 dark:text-white/50 ml-0.5">
              /{equipment.rentalType.toLowerCase()}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleDetailsClick(e);
            }}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-black hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90 transition-colors shrink-0"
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
