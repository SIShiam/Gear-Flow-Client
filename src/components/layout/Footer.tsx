'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Shield, CheckCircle2, ArrowRight } from 'lucide-react';
import Swal from 'sweetalert2';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    Swal.fire({
      icon: 'success',
      title: 'Subscribed!',
      text: 'You will receive the latest equipment deals and fleet updates.',
      timer: 1800,
      showConfirmButton: false,
    });
    setNewsletterEmail('');
  };

  return (
    <div className="mt-16 sm:mt-24">
      {/* Overlapping Black CTA / Newsletter Banner (Signature SHOP.CO Style) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[20px] bg-black text-white dark:bg-white dark:text-black px-6 py-8 sm:px-12 lg:px-16 sm:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10 shadow-sm">
          <div className="max-w-xl">
            <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-[40px] uppercase tracking-tight leading-[1.08]">
              STAY UPTO DATE ABOUT OUR LATEST OFFERS
            </h2>
          </div>

          <form onSubmit={handleSubscribe} className="w-full lg:w-[360px] space-y-3 shrink-0">
            <div className="relative">
              <Mail className="w-4 h-4 text-black/45 dark:text-white/45 absolute left-4 top-3.5" />
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full pl-11 pr-4 py-3 rounded-full bg-white text-black dark:bg-[#1C1C1E] dark:text-white text-sm placeholder:text-black/45 dark:placeholder:text-white/45 outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-white text-black hover:bg-white/90 dark:bg-black dark:text-white dark:hover:bg-black/85 text-sm font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <span>Subscribe to Newsletter</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Surface */}
      <footer className="-mt-20 pt-28 sm:pt-32 pb-12 bg-[#F0F0F0] dark:bg-[#111111] text-black/60 dark:text-white/60 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Brand Info */}
            <div className="sm:col-span-2 space-y-4">
              <Link href="/" className="inline-block">
                <span className="font-display font-black text-3xl tracking-tighter uppercase text-black dark:text-white leading-none">
                  GEARFLOW
                </span>
              </Link>
              <p className="text-sm text-black/60 dark:text-white/60 leading-relaxed max-w-xs">
                We have equipment that suits your project scale and that you&apos;re proud to operate. From construction to cinema.
              </p>
              <div className="flex items-center gap-3 pt-2">
                {/* New X Logo (rebranded Twitter) */}
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X (formerly Twitter)"
                  className="w-9 h-9 rounded-full bg-white dark:bg-[#1C1C1E] border border-black/15 dark:border-white/15 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black text-black dark:text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-white dark:bg-[#1C1C1E] border border-black/15 dark:border-white/15 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black text-black dark:text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.5 1.5 0 0 0 1.5-1.5 1.5 1.5 0 0 0-1.5-1.5 1.5 1.5 0 0 0-1.5 1.5 1.5 1.5 0 0 0 1.5 1.5m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                  </svg>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-full bg-white dark:bg-[#1C1C1E] border border-black/15 dark:border-white/15 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black text-black dark:text-white flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Explore */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-black dark:text-white mb-4">
                Explore
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/equipment" className="hover:text-black dark:hover:text-white transition-colors">
                    All Equipment
                  </Link>
                </li>
                <li>
                  <Link href="/equipment?category=Construction+Equipment" className="hover:text-black dark:hover:text-white transition-colors">
                    Construction Gear
                  </Link>
                </li>
                <li>
                  <Link href="/equipment?category=Photography+Equipment" className="hover:text-black dark:hover:text-white transition-colors">
                    Cinema &amp; Camera
                  </Link>
                </li>
                <li>
                  <Link href="/equipment?category=Agriculture+Equipment" className="hover:text-black dark:hover:text-white transition-colors">
                    Agriculture Gear
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-black dark:text-white mb-4">
                Company
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/about" className="hover:text-black dark:hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/#how-it-works" className="hover:text-black dark:hover:text-white transition-colors">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-black dark:hover:text-white transition-colors">
                    Contact Support
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/owner/add-equipment" className="hover:text-black dark:hover:text-white transition-colors">
                    List Your Gear
                  </Link>
                </li>
                <li>
                  <Link href="/admin-login" className="hover:text-black dark:hover:text-white transition-colors">
                    Admin Portal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Headquarters */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-black dark:text-white mb-4">
                Headquarters
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-black dark:text-white" />
                  <span>100 Tech Blvd, San Francisco, CA</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 shrink-0 text-black dark:text-white" />
                  <span>+1 (800) 432-7356</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 shrink-0 text-black dark:text-white" />
                  <span>support@gearflow.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-6 border-t border-black/10 dark:border-white/10 text-xs flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>GearFlow © 2024-{new Date().getFullYear()}, All Rights Reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white dark:bg-[#1C1C1E] border border-black/10 dark:border-white/10 text-black dark:text-white font-semibold shadow-2xs">
                <Shield className="w-3.5 h-3.5 text-emerald-600" /> Stripe
              </span>
              <span className="inline-flex items-center px-3 py-1.5 rounded-md bg-white dark:bg-[#1C1C1E] border border-black/10 dark:border-white/10 text-black dark:text-white font-bold">
                VISA
              </span>
              <span className="inline-flex items-center px-3 py-1.5 rounded-md bg-white dark:bg-[#1C1C1E] border border-black/10 dark:border-white/10 text-black dark:text-white font-bold">
                Mastercard
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-white dark:bg-[#1C1C1E] border border-black/10 dark:border-white/10 text-black dark:text-white font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Insured
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
