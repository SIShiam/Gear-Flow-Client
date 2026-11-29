'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Equipment, Review } from '../types';
import { api } from '../services/api';
import EquipmentCard from '../components/equipment/EquipmentCard';
import {
  Wrench,
  Camera,
  Truck,
  Tractor,
  Cpu,
  PartyPopper,
  ShieldCheck,
  Zap,
  Clock,
  CreditCard,
  Headphones,
  Star,
  Quote,
  ArrowRight,
  CheckCircle,
  Building2,
  TrendingUp,
} from 'lucide-react';

export default function HomePage() {
  const [featuredEquipment, setFeaturedEquipment] = useState<Equipment[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [equipmentData, reviewsData] = await Promise.all([
          api.getFeaturedEquipment(),
          api.getReviews(),
        ]);
        setFeaturedEquipment(equipmentData.slice(0, 6));
        setReviews(reviewsData.slice(0, 4));
      } catch (err) {
        console.error('Error loading home data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  const categories = [
    {
      name: 'Construction Equipment',
      icon: Wrench,
      description: 'Excavators, skid steers, cranes & concrete mixers',
      itemsCount: '480+ Available',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Photography Equipment',
      icon: Camera,
      description: 'Cinema cameras, prime lenses, drones & gimbals',
      itemsCount: '320+ Available',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Vehicles & Transportation',
      icon: Truck,
      description: 'Heavy duty haulers, flatbeds & utility vans',
      itemsCount: '190+ Available',
      image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Agriculture Equipment',
      icon: Tractor,
      description: 'Utility tractors, balers & orchard harvesters',
      itemsCount: '150+ Available',
      image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Electronics',
      icon: Cpu,
      description: 'Thermal cameras, digital audio consoles & drones',
      itemsCount: '210+ Available',
      image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Event Equipment',
      icon: PartyPopper,
      description: 'Silent 50kVA generators, trussing & concert staging',
      itemsCount: '180+ Available',
      image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const whyChooseUs = [
    {
      icon: CreditCard,
      title: 'Affordable & Transparent Pricing',
      description: 'Rent top-tier machinery at fair daily, weekly, or monthly rates without hidden broker fees.',
    },
    {
      icon: ShieldCheck,
      title: '100% Verified Equipment Owners',
      description: 'Every equipment owner is identity-vetted with certified inspection and maintenance logs.',
    },
    {
      icon: Clock,
      title: 'Flexible Rental Periods',
      description: 'Reserve by the day, week, or month with seamless extension options and flexible handoffs.',
    },
    {
      icon: Zap,
      title: 'Stripe Protected Escrow',
      description: 'Payments remain protected in secure Stripe escrow until you receive and verify the equipment.',
    },
    {
      icon: Headphones,
      title: '24/7 Dedicated Support',
      description: 'Direct priority assistance for job-site logistics, operator dispatch, and sudden schedule changes.',
    },
    {
      icon: Building2,
      title: 'Commercial Insurance Coverage',
      description: 'Comprehensive damage waiver and site indemnity policies built into every booking agreement.',
    },
  ];

  const howItWorksSteps = [
    {
      step: '01',
      title: 'Discover & Compare',
      desc: 'Search our verified equipment catalog by category, location, and rental price to find the exact model you need.',
    },
    {
      step: '02',
      title: 'Select Rental Dates',
      desc: 'Pick your start and finish dates. Our platform instantly calculates dynamic rates and checks real-time inventory.',
    },
    {
      step: '03',
      title: 'Secure Stripe Checkout',
      desc: 'Complete booking with Stripe encryption. Funds are safely held in escrow until physical handover.',
    },
    {
      step: '04',
      title: 'Operate & Return',
      desc: 'Receive delivery directly to your job site, complete your project, and return equipment hassle-free.',
    },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* 1. HERO BANNER SECTION (Framer Motion) */}
      <section className="relative pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <p className="text-xs font-medium text-[#737373] dark:text-[#85858b]">
                Commercial equipment rental marketplace
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium text-[#171717] dark:text-[#ededed] tracking-[-0.02em] leading-[1.06]">
                Rent industrial and creative gear directly from verified owners
              </h1>

              <p className="text-base sm:text-lg text-[#525252] dark:text-[#a1a1a6] leading-relaxed max-w-xl">
                GearFlow connects contractors, film crews, and agricultural operators with inspected machinery. Browse live inventory, book dates, and pay through Stripe escrow.
              </p>

              {/* CTA Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href="/equipment"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-medium text-white bg-[#171717] hover:bg-[#262626] dark:bg-[#ededed] dark:text-[#171717] dark:hover:bg-white transition-colors"
                >
                  <span>Explore equipment</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>

                <Link
                  href="/dashboard/owner/add-equipment"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-medium border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#19191b] text-[#171717] dark:text-[#ededed] hover:bg-[#f4f4f5] dark:hover:bg-[#232325] transition-colors"
                >
                  <span>List your equipment</span>
                </Link>
              </div>

              {/* Metrics Bar */}
              <div className="pt-8 grid grid-cols-3 gap-4 border-t border-black/[0.08] dark:border-white/[0.08]">
                <div>
                  <div className="text-2xl sm:text-[28px] font-medium text-[#171717] dark:text-[#ededed] tabular-nums">1,500+</div>
                  <div className="text-xs text-[#737373] dark:text-[#85858b] mt-1">Active listings</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-[28px] font-medium text-[#171717] dark:text-[#ededed] tabular-nums">99.8%</div>
                  <div className="text-xs text-[#737373] dark:text-[#85858b] mt-1">Inspected fleet</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-[28px] font-medium text-[#171717] dark:text-[#ededed] tabular-nums">$4.8M+</div>
                  <div className="text-xs text-[#737373] dark:text-[#85858b] mt-1">Renter savings</div>
                </div>
              </div>
            </motion.div>

            {/* Right Visual Image Card (Framer Motion) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-2xl overflow-hidden border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#19191b]">
                <img
                  src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1000&q=80"
                  alt="Industrial Machinery"
                  className="w-full h-64 sm:h-[360px] lg:h-[420px] object-cover"
                />
                <div className="p-5 border-t border-black/[0.08] dark:border-white/[0.08] flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-[#171717] dark:text-[#ededed]">
                      Caterpillar and Bobcat Fleet
                    </h3>
                    <p className="text-xs text-[#737373] dark:text-[#85858b] mt-0.5">
                      Pre-inspected machinery ready for site dispatch
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#525252] dark:text-[#a1a1a6] shrink-0">
                    <span className="w-2 h-2 rounded-full bg-[#16a34a] dark:bg-[#4cc38a]" />
                    Live stock
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES SECTION (Framer Motion) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 mb-10">
          <span className="text-xs font-medium text-[#737373] dark:text-[#85858b] block">
            Equipment categories
          </span>
          <h2 className="text-2xl sm:text-3xl font-medium text-[#171717] dark:text-[#ededed] tracking-tight">
            Browse by trade and industry
          </h2>
          <p className="text-sm text-[#525252] dark:text-[#a1a1a6] max-w-xl">
            From earthmoving machinery to cinema camera packages, find the gear built for your job.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={`/equipment?category=${encodeURIComponent(cat.name)}`}
                  className="group block rounded-xl overflow-hidden border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#19191b] hover:border-black/20 dark:hover:border-white/20 transition-colors"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-[#f4f4f5] dark:bg-[#232325]">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#737373] dark:text-[#85858b]">
                      <span className="inline-flex items-center gap-2">
                        <Icon className="w-4 h-4" strokeWidth={1.5} />
                        <span className="font-mono tabular-nums">{cat.itemsCount}</span>
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#737373] dark:text-[#85858b] group-hover:text-[#171717] dark:group-hover:text-[#ededed] transition-colors" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-base font-medium text-[#171717] dark:text-[#ededed]">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#525252] dark:text-[#a1a1a6]">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. FEATURED EQUIPMENT SECTION (6 MongoDB Limit Items - Framer Motion) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-[#737373] dark:text-[#85858b] block">
              Verified fleet
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#171717] dark:text-[#ededed] tracking-tight">
              Featured equipment
            </h2>
            <p className="text-sm text-[#525252] dark:text-[#a1a1a6]">
              Inspected machinery and production gear ready for reservation
            </p>
          </div>
          <Link
            href="/equipment"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#b45309] dark:text-[#fbbf24] hover:underline"
          >
            <span>View all equipment</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-[#737373] dark:text-[#85858b]">
            Loading featured machinery
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEquipment.map((item, idx) => (
              <EquipmentCard key={item._id} equipment={item} index={idx} />
            ))}
          </div>
        )}
      </section>

      {/* 4. WHY CHOOSE US SECTION */}
      <section className="bg-[#f4f4f5] dark:bg-[#0f0f10] py-16 border-y border-black/[0.08] dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-12">
            <span className="text-xs font-medium text-[#737373] dark:text-[#85858b] block">
              Platform standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#171717] dark:text-[#ededed] tracking-tight">
              Why contractors rent on GearFlow
            </h2>
            <p className="text-sm text-[#525252] dark:text-[#a1a1a6] max-w-xl">
              Direct owner pricing, documented maintenance, and escrow-backed reservations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="p-6 rounded-xl bg-white dark:bg-[#19191b] border border-black/[0.08] dark:border-white/[0.08] space-y-3"
                >
                  <Icon className="w-5 h-5 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
                  <h3 className="text-base font-medium text-[#171717] dark:text-[#ededed]">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#525252] dark:text-[#a1a1a6] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. EXTRA SECTION 1: HOW IT WORKS */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 mb-12">
          <span className="text-xs font-medium text-[#737373] dark:text-[#85858b] block">
            Rental workflow
          </span>
          <h2 className="text-2xl sm:text-3xl font-medium text-[#171717] dark:text-[#ededed] tracking-tight">
            How GearFlow works
          </h2>
          <p className="text-sm text-[#525252] dark:text-[#a1a1a6] max-w-xl">
            Reserve heavy machinery or camera packages in four steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {howItWorksSteps.map((step) => (
            <div
              key={step.step}
              className="p-6 rounded-xl bg-white dark:bg-[#19191b] border border-black/[0.08] dark:border-white/[0.08] space-y-3"
            >
              <div className="text-sm font-mono text-[#737373] dark:text-[#85858b] tabular-nums">
                {step.step}
              </div>
              <h3 className="text-base font-medium text-[#171717] dark:text-[#ededed]">
                {step.title}
              </h3>
              <p className="text-xs text-[#525252] dark:text-[#a1a1a6] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS SECTION (At least 4 reviews) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 mb-12">
          <span className="text-xs font-medium text-[#737373] dark:text-[#85858b] block">
            Customer reviews
          </span>
          <h2 className="text-2xl sm:text-3xl font-medium text-[#171717] dark:text-[#ededed] tracking-tight">
            Feedback from builders and crews
          </h2>
          <p className="text-sm text-[#525252] dark:text-[#a1a1a6] max-w-xl">
            Reviews from site superintendents, event producers, and cinematographers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between p-6 rounded-xl bg-white dark:bg-[#19191b] border border-black/[0.08] dark:border-white/[0.08]"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" strokeWidth={1.5} />
                  ))}
                </div>
                <p className="text-xs text-[#525252] dark:text-[#a1a1a6] leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-black/[0.06] dark:border-white/[0.06] flex items-center gap-3">
                <img
                  src={rev.customerPhoto}
                  alt={rev.customerName}
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <h4 className="text-xs font-medium text-[#171717] dark:text-[#ededed] truncate">
                    {rev.customerName}
                  </h4>
                  <p className="text-[11px] text-[#737373] dark:text-[#85858b] truncate">
                    {rev.customerRole}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. EXTRA SECTION 2: OWNER FLEET MONETIZATION / CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#171717] dark:bg-[#19191b] text-[#ededed] p-8 sm:p-12 border border-white/[0.08]">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-medium text-[#a1a1a6] block">
              For equipment owners
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight leading-tight">
              List idle machinery and manage rentals in one place
            </h2>
            <p className="text-sm sm:text-base text-[#a1a1a6] leading-relaxed">
              Set daily, weekly, or monthly rates on excavators, generators, tractors, and camera packages with Stripe-protected payouts.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Link
                href="/dashboard/owner/add-equipment"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-medium text-[#171717] bg-[#ededed] hover:bg-white transition-colors"
              >
                <span>List equipment</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-medium border border-white/[0.12] hover:bg-white/[0.06] text-[#ededed] transition-colors"
              >
                <span>Contact fleet support</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
