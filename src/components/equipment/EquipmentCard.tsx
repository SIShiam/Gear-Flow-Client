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
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index, 5) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col h-full bg-white dark:bg-[#19191b] border border-black/[0.08] dark:border-white/[0.08] rounded-xl overflow-hidden hover:border-black/20 dark:hover:border-white/20 transition-colors"
    >
      {/* Image Container with Uniform Aspect Ratio */}
      <div className="relative w-full h-52 bg-[#f4f4f5] dark:bg-[#232325] overflow-hidden">
        <img
          src={equipment.image}
          alt={equipment.name}
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
      </div>

      {/* Card Content - Flex column to fill equal height */}
      <div className="flex flex-col flex-grow p-5 justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs mb-2">
            <span className="text-[#737373] dark:text-[#85858b] truncate">
              {equipment.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#525252] dark:text-[#a1a1a6] shrink-0">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isAvailable ? 'bg-[#16a34a] dark:bg-[#4cc38a]' : 'bg-[#dc2626] dark:bg-[#e5484d]'
                }`}
              />
              {isAvailable ? `In stock (${equipment.availableQuantity})` : 'Rented out'}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-base font-medium text-[#171717] dark:text-[#ededed] line-clamp-2">
            {equipment.name}
          </h3>

          {/* Location & Model */}
          <div className="flex items-center gap-1.5 text-xs text-[#737373] dark:text-[#85858b] mt-1.5">
            <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
            <span className="truncate">{equipment.location} · {equipment.brand}</span>
          </div>
        </div>

        {/* Pricing and Action Button */}
        <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] text-[#737373] dark:text-[#85858b]">Rate</div>
            <div className="text-lg font-semibold text-[#171717] dark:text-[#ededed] tabular-nums">
              ${equipment.rentalPrice}
              <span className="text-xs font-normal text-[#737373] dark:text-[#85858b]">
                /{equipment.rentalType.toLowerCase()}
              </span>
            </div>
          </div>

          <button
            onClick={handleDetailsClick}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-white bg-[#171717] hover:bg-[#262626] dark:bg-[#ededed] dark:text-[#171717] dark:hover:bg-white transition-colors"
          >
            <span>View details</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default EquipmentCard;
