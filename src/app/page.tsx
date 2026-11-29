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
      image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=600&q=80',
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
    <div className="space-y-24 pb-20">
      {/* 1. HERO BANNER SECTION (Framer Motion) */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
        {/* Subtle Background Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-brand-500/10 via-amber-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-700 dark:text-brand-300 text-xs font-bold uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 text-brand-500" />
                Trusted Commercial Equipment Marketplace
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
                Rent Industrial & Creative Gear <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-amber-500 to-amber-600">Without Compromise.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                GearFlow connects industrial contractors, filmmakers, and agricultural operators with certified equipment owners. Browse, reserve, and pay securely with Stripe protection.
              </p>

              {/* CTA Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                <Link
                  href="/equipment"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-brand-600 to-amber-500 hover:from-brand-500 hover:to-amber-400 shadow-xl shadow-brand-500/30 hover:scale-[1.02] active:scale-95 transition-all"
                >
                  <span>Explore All Equipment</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/dashboard/owner/add-equipment"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold border-2 border-slate-200 dark:border-slate-800 hover:border-brand-500 dark:hover:border-brand-500 text-slate-800 dark:text-slate-100 hover:bg-slate-100/50 dark:hover:bg-slate-900/50 transition-all"
                >
                  <span>List Your Equipment</span>
                </Link>
              </div>

              {/* Metrics Bar */}
              <div className="pt-8 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">1,500+</div>
                  <div className="text-xs font-semibold text-slate-400">Active Listings</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">99.8%</div>
                  <div className="text-xs font-semibold text-slate-400">Verified Fleet</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">$4.8M+</div>
                  <div className="text-xs font-semibold text-slate-400">Renter Savings</div>
                </div>
              </div>
            </motion.div>

            {/* Right Visual Image Card (Framer Motion) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl bg-white dark:bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1000&q=80"
                  alt="Industrial Machinery"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-6 text-white">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500 text-xs font-bold w-fit mb-2">
                    <CheckCircle className="w-3.5 h-3.5" /> Instant Delivery Available
                  </div>
                  <h3 className="text-xl font-bold">Caterpillar & Bobcat Ready Fleet</h3>
                  <p className="text-xs text-slate-300 mt-1">Pre-inspected with zero downtime guarantee.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES SECTION (Framer Motion) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
            Broad Industry Reach
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Popular Equipment Categories
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            From heavy earthmovers to professional Hollywood cinema packages, rent the exact gear for your trade.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <Link
                  href={`/equipment?category=${encodeURIComponent(cat.name)}`}
                  className="group relative block rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-xl hover:shadow-brand-500/10 hover:border-brand-500/40 transition-all duration-300"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/30 transition-colors" />
                    <div className="absolute top-3.5 left-3.5 p-2.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 text-brand-600 dark:text-brand-400 shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-900/80 text-white backdrop-blur-md">
                      {cat.itemsCount}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors flex items-center justify-between">
                      <span>{cat.name}</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              Verified & Ready For Dispatch
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
              Featured Equipment
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Top-rated machinery and production gear ready for immediate reservation.
            </p>
          </div>
          <Link
            href="/equipment"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 dark:text-brand-400 hover:text-brand-500 transition-colors"
          >
            <span>View All Equipment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="py-20 text-center text-slate-400 animate-pulse font-medium">
            Loading featured machinery...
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
      <section className="bg-slate-100 dark:bg-slate-900/60 py-20 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              Platform Benefits
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Why Industry Pros Choose GearFlow
            </h2>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              We eliminate equipment downtime, broker commissions, and uncertain fleet maintenance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-md transition-shadow space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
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
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
            Streamlined Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            How GearFlow Operates
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Rent and dispatch heavy machinery or high-end cameras in 4 simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {howItWorksSteps.map((step) => (
            <div
              key={step.step}
              className="relative p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3"
            >
              <div className="text-4xl font-black text-brand-500/30">
                {step.step}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {step.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS SECTION (At least 4 reviews) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
            Verified Contractor Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Trusted by Builders & Creators
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Read authentic reviews from enterprise superintendents, event producers, and cinematographers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <div className="space-y-3">
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                <img
                  src={rev.customerPhoto}
                  alt={rev.customerName}
                  className="w-10 h-10 rounded-full object-cover border border-brand-500/30"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    {rev.customerName}
                  </h4>
                  <p className="text-[10px] text-slate-400 truncate max-w-[150px]">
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
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-brand-950 to-slate-900 text-white p-8 sm:p-12 lg:p-16 border border-brand-500/30 shadow-2xl">
          <div className="max-w-2xl space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-bold uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5" /> Turn Idle Equipment Into Revenue
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Own Idle Equipment? Monetize Your Fleet with Full Insurance.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Join thousands of certified contractors and production rental houses earning passive revenue on excavators, generators, tractors, and camera bodies.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <Link
                href="/dashboard/owner/add-equipment"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-slate-950 bg-brand-400 hover:bg-brand-300 shadow-lg shadow-brand-500/30 active:scale-95 transition-all"
              >
                <span>Start Listing Today</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl font-semibold border border-white/20 hover:bg-white/10 text-white transition-colors"
              >
                <span>Talk to Fleet Specialist</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
