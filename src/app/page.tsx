'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Equipment, Review } from '../types';
import { api } from '../services/api';
import EquipmentCard from '../components/equipment/EquipmentCard';
import {
  ShieldCheck,
  Zap,
  Clock,
  CreditCard,
  Headphones,
  Star,
  ArrowRight,
  CheckCircle2,
  Building2,
} from 'lucide-react';

const SparkleIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 56 56" fill="currentColor" className={className} aria-hidden="true">
    <path d="M28 0C29.5 18.5 37.5 26.5 56 28C37.5 29.5 29.5 37.5 28 56C26.5 37.5 18.5 29.5 0 28C18.5 26.5 26.5 18.5 28 0Z" />
  </svg>
);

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
      span: 'lg:col-span-5',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Photography Equipment',
      span: 'lg:col-span-7',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Vehicles & Transportation',
      span: 'lg:col-span-7',
      image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Agriculture Equipment',
      span: 'lg:col-span-5',
      image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Electronics',
      span: 'lg:col-span-5',
      image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80',
    },
    {
      name: 'Event Equipment',
      span: 'lg:col-span-7',
      image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const whyChooseUs = [
    {
      icon: CreditCard,
      title: 'Affordable Rental Pricing',
      description: 'Rent commercial machinery at transparent daily, weekly, or monthly rates without hidden broker fees.',
    },
    {
      icon: ShieldCheck,
      title: 'Verified Equipment Owners',
      description: 'Every equipment owner is identity-vetted with documented inspection and maintenance records.',
    },
    {
      icon: Clock,
      title: 'Flexible Rental Periods',
      description: 'Reserve by the day, week, or month with straightforward scheduling and handoff.',
    },
    {
      icon: Zap,
      title: 'Secure Stripe Payments',
      description: 'Every booking is processed through encrypted Stripe checkout with full transaction records.',
    },
    {
      icon: Headphones,
      title: '24/7 Dispatch Support',
      description: 'Dedicated operations support for job-site logistics and schedule adjustments.',
    },
    {
      icon: Building2,
      title: 'Commercial Coverage',
      description: 'Clear rental terms and damage protection built into every booking agreement.',
    },
  ];

  const howItWorksSteps = [
    {
      step: '01',
      title: 'Browse & Filter',
      desc: 'Search verified machinery by category, location, availability, and daily or monthly rate.',
    },
    {
      step: '02',
      title: 'Pick Your Dates',
      desc: 'Choose rental start and end dates, required quantity, and delivery address in seconds.',
    },
    {
      step: '03',
      title: 'Pay via Stripe',
      desc: 'Complete secure Stripe checkout to lock in your reservation and receive instant confirmation.',
    },
    {
      step: '04',
      title: 'Operate & Return',
      desc: 'Put the equipment to work on-site and return it smoothly when your rental period ends.',
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. HERO BANNER SECTION + BLACK BRAND STRIP (SHOP.CO Aesthetic + Framer Motion) */}
      <div>
        <section className="bg-[#F2F0F1] dark:bg-[#141414] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Copy */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-6 space-y-6 pb-4 lg:pb-16"
              >
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-black uppercase tracking-tight text-black dark:text-white leading-[1.02]">
                  FIND EQUIPMENT THAT MATCHES YOUR WORK
                </h1>

                <p className="text-sm sm:text-base text-black/60 dark:text-white/60 leading-relaxed max-w-lg">
                  Browse through our diverse range of meticulously maintained machinery, cinema cameras, and commercial gear, designed to power your toughest projects.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <Link
                    href="/equipment"
                    className="inline-flex items-center justify-center gap-2 px-12 py-4 rounded-full text-sm font-semibold text-white bg-black hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/90 transition-colors"
                  >
                    <span>Rent Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/dashboard/owner/add-equipment"
                    className="inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-semibold border border-black/15 dark:border-white/20 text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                  >
                    List Your Gear
                  </Link>
                </div>

                {/* 3-Column Metrics */}
                <div className="pt-6 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg">
                  <div className="pr-3 border-r border-black/10 dark:border-white/10">
                    <div className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-black dark:text-white leading-tight">
                      200+
                    </div>
                    <div className="text-[11px] sm:text-xs text-black/60 dark:text-white/60 mt-1">
                      Verified Owners
                    </div>
                  </div>
                  <div className="pr-3 border-r border-black/10 dark:border-white/10">
                    <div className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-black dark:text-white leading-tight">
                      2,000+
                    </div>
                    <div className="text-[11px] sm:text-xs text-black/60 dark:text-white/60 mt-1">
                      Quality Equipment
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-black dark:text-white leading-tight">
                      30,000+
                    </div>
                    <div className="text-[11px] sm:text-xs text-black/60 dark:text-white/60 mt-1">
                      Happy Renters
                    </div>
                  </div>
                </div>
              </motion.div>

                {/* Right Visual with Animated 4-Point Sparkles */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="lg:col-span-6 relative flex justify-center self-end"
              >
                <motion.div
                  animate={{ rotate: [0, 12, 0], scale: [1, 1.08, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 pointer-events-none"
                >
                  <SparkleIcon className="w-12 h-12 sm:w-16 sm:h-16 text-black dark:text-white" />
                </motion.div>
                <motion.div
                  animate={{ rotate: [0, -15, 0], scale: [1, 1.12, 1] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute bottom-24 left-4 sm:bottom-36 sm:left-4 z-10 pointer-events-none"
                >
                  <SparkleIcon className="w-8 h-8 sm:w-10 sm:h-10 text-black dark:text-white" />
                </motion.div>

                <div className="relative w-full rounded-t-[28px] lg:rounded-t-[32px] overflow-hidden bg-white dark:bg-[#1C1C1E] shadow-sm">
                  <img
                    src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1000&q=80"
                    alt="Industrial Machinery Showcase"
                    className="w-full h-72 sm:h-[400px] lg:h-[480px] object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Solid Black Partner / Brand Strip */}
        <div className="bg-black text-white dark:bg-white dark:text-black py-7 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center sm:justify-between gap-6 sm:gap-8 text-lg sm:text-2xl lg:text-3xl font-display font-black tracking-wider uppercase">
            <span>CATERPILLAR</span>
            <span>JOHN DEERE</span>
            <span>SONY PRO</span>
            <span>DEWALT</span>
            <span>BOBCAT</span>
          </div>
        </div>
      </div>

      {/* 2. FEATURED EQUIPMENT SECTION (6 MongoDB Limit Items - Framer Motion) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14 space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-black uppercase tracking-tight text-black dark:text-white">
            FEATURED EQUIPMENT
          </h2>
          <p className="text-sm text-black/60 dark:text-white/60">
            Top-rated machinery and production gear ready for immediate booking
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, idx) => (
              <div key={idx} className="space-y-3 animate-pulse">
                <div className="h-60 sm:h-64 rounded-[20px] bg-[#F0EEED] dark:bg-[#1C1C1E]" />
                <div className="h-4 w-24 bg-[#F0EEED] dark:bg-[#1C1C1E] rounded" />
                <div className="h-5 w-3/4 bg-[#F0EEED] dark:bg-[#1C1C1E] rounded" />
                <div className="h-6 w-1/3 bg-[#F0EEED] dark:bg-[#1C1C1E] rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {featuredEquipment.map((item, idx) => (
              <EquipmentCard key={item._id} equipment={item} index={idx} />
            ))}
          </div>
        )}

        <div className="mt-10 sm:mt-12 text-center">
          <Link
            href="/equipment"
            className="inline-flex items-center justify-center px-14 py-3.5 rounded-full text-sm font-semibold border border-black/15 dark:border-white/20 text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
          >
            View All
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-black/10 dark:border-white/10" />
      </div>

      {/* 3. CATEGORIES SECTION (Bento Container - Framer Motion) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] sm:rounded-[40px] bg-[#F0F0F0] dark:bg-[#141414] p-6 sm:p-10 lg:p-14">
          <h2 className="font-display text-center text-3xl sm:text-4xl lg:text-[48px] font-black uppercase tracking-tight text-black dark:text-white mb-8 sm:mb-12">
            BROWSE BY CATEGORY
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className={cat.span}
              >
                <Link
                  href={`/equipment?category=${encodeURIComponent(cat.name)}`}
                  className="group relative block h-52 sm:h-64 rounded-[20px] overflow-hidden bg-white dark:bg-[#1C1C1E] border border-black/5 dark:border-white/10"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-transparent dark:from-black/85 dark:via-black/55 dark:to-transparent" />
                  <div className="absolute top-6 left-6 max-w-[220px]">
                    <h3 className="text-xl sm:text-2xl font-bold text-black dark:text-white leading-snug">
                      {cat.name}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12 space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-black dark:text-white">
            WHY CHOOSE GEARFLOW
          </h2>
          <p className="text-sm text-black/60 dark:text-white/60 max-w-xl mx-auto">
            Transparent pricing, verified equipment owners, and secure Stripe checkout on every rental.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {whyChooseUs.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className="p-6 sm:p-7 rounded-[20px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 space-y-3 hover:border-black/25 dark:hover:border-white/25 transition-colors shadow-sm hover:shadow-md"
              >
                <div className="w-11 h-11 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-black dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-sm text-black/60 dark:text-white/60 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 5. EXTRA SECTION 1: HOW IT WORKS */}
      <section id="how-it-works" className="scroll-mt-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-10 sm:mb-12 space-y-2"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-black dark:text-white">
            HOW IT WORKS
          </h2>
          <p className="text-sm text-black/60 dark:text-white/60 max-w-xl mx-auto">
            Book heavy machinery or production equipment in four simple steps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {howItWorksSteps.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="p-6 sm:p-7 rounded-[20px] bg-[#F2F0F1] dark:bg-[#141414] border border-transparent hover:border-black/10 dark:hover:border-white/15 space-y-3 transition-colors"
            >
              <span className="font-display text-3xl font-black text-black/25 dark:text-white/25 block">
                {step.step}
              </span>
              <h3 className="text-lg font-bold text-black dark:text-white">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-black/60 dark:text-white/60 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS SECTION (At least 4 reviews) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-black uppercase tracking-tight text-black dark:text-white">
            OUR HAPPY CUSTOMERS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between p-6 sm:p-7 rounded-[20px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/10 hover:border-black/25 dark:hover:border-white/25 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <h4 className="text-base font-bold text-black dark:text-white">
                    {rev.customerName}
                  </h4>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                </div>

                <p className="text-xs sm:text-sm text-black/60 dark:text-white/60 leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-black/5 dark:border-white/10 text-xs text-black/50 dark:text-white/50 truncate">
                {rev.customerRole}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
