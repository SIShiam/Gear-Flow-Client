'use client';

import React from 'react';
import Link from 'next/link';
import { Wrench, Mail, Phone, MapPin, Shield, CheckCircle2, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-black/[0.08] dark:border-white/[0.08] bg-[#0f0f10] text-[#a1a1a6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#ededed] flex items-center justify-center text-[#171717]">
                <Wrench className="w-4 h-4" strokeWidth={1.75} />
              </div>
              <span className="text-[17px] font-semibold tracking-tight text-[#ededed]">
                GearFlow
              </span>
            </Link>
            <p className="text-sm text-[#85858b] leading-relaxed max-w-sm">
              Commercial equipment marketplace connecting fleet owners with contractors, production crews, and agricultural operators.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {/* New X Logo (rebranded Twitter) */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X (formerly Twitter)"
                className="w-8 h-8 rounded-lg bg-[#19191b] border border-white/[0.08] hover:bg-[#232325] text-[#a1a1a6] hover:text-[#ededed] flex items-center justify-center transition-colors"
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
                className="w-8 h-8 rounded-lg bg-[#19191b] border border-white/[0.08] hover:bg-[#232325] text-[#a1a1a6] hover:text-[#ededed] flex items-center justify-center transition-colors"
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
                className="w-8 h-8 rounded-lg bg-[#19191b] border border-white/[0.08] hover:bg-[#232325] text-[#a1a1a6] hover:text-[#ededed] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-medium text-[#ededed] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/equipment" className="hover:text-brand-400 transition-colors">
                  All Equipment
                </Link>
              </li>
              <li>
                <Link href="/equipment?category=Construction+Equipment" className="hover:text-brand-400 transition-colors">
                  Construction Heavy Gear
                </Link>
              </li>
              <li>
                <Link href="/equipment?category=Photography+Equipment" className="hover:text-brand-400 transition-colors">
                  Cinema & Camera Gear
                </Link>
              </li>
              <li>
                <Link href="/equipment?category=Agriculture+Equipment" className="hover:text-brand-400 transition-colors">
                  Agriculture Machinery
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-brand-400 transition-colors">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-medium text-[#ededed] mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-brand-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-400 transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <span className="text-slate-400">Owner Guarantee Program</span>
              </li>
              <li>
                <span className="text-slate-400">Security & Damage Protection</span>
              </li>
              <li>
                <span className="text-slate-400">Terms & Service Agreement</span>
              </li>
            </ul>
          </div>

          {/* Contact / Office */}
          <div>
            <h4 className="text-sm font-medium text-[#ededed] mb-4">
              Headquarters
            </h4>
            <ul className="space-y-3 text-sm text-[#85858b]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#85858b] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>100 Tech Blvd, Financial District, San Francisco, CA</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#85858b] shrink-0" strokeWidth={1.5} />
                <span>+1 (800) 432-7356</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#85858b] shrink-0" strokeWidth={1.5} />
                <span>support@gearflow.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/[0.08] text-xs text-[#85858b] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} GearFlow Inc. All rights reserved</p>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-[#a1a1a6]">
              <Shield className="w-3.5 h-3.5 text-[#4cc38a]" strokeWidth={1.5} /> Stripe escrow protected
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#a1a1a6]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#85858b]" strokeWidth={1.5} /> Verified fleet
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
