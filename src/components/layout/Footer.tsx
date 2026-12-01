'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, MapPin, Clock, ArrowUp, ArrowRight, ShieldCheck } from 'lucide-react';
import { NAV_SERVICES, NAV_LOCATIONS } from '@/lib/nav';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const services = NAV_SERVICES;
  const locations = NAV_LOCATIONS;

  return (
    <footer className="bg-[#081C38] text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-800/80">
          {/* Col 1: About & Quick Contact */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1363DF] flex items-center justify-center text-white">
                <ShieldCheck className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <span className="block font-bold text-lg leading-tight text-white">
                  Crossroads Gutter Cleaning
                </span>
                <span className="text-xs text-blue-300 uppercase tracking-wider font-semibold">
                  Victoria, Texas
                </span>
              </div>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed">
              Your local partner for dependable rainwater management, hand gutter cleaning, and roofline protection throughout Victoria, Texas, and the Crossroads region.
            </p>

            <div className="space-y-2.5 pt-2">
              <a
                href="tel:+13615791699"
                className="flex items-center gap-3 text-sm text-gray-200 hover:text-yellow-400 transition"
              >
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-yellow-400 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="font-semibold">+13615791699</span>
              </a>

              <div className="flex items-start gap-3 text-sm text-gray-300">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-yellow-400 shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>Victoria, TX &amp; Surrounding Crossroads Areas</span>
              </div>

              <div className="flex items-start gap-3 text-sm text-gray-300">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-yellow-400 shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <span>Mon–Sat: 7:00 AM – 6:00 PM</span>
              </div>
            </div>
          </div>

          {/* Col 2: Services (All 14 crawlable links in compact 2-sublist or clean list) */}
          <div>
            <h2 className="text-base font-bold text-white uppercase tracking-wider mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#1363DF]"></span>
              Our Services
            </h2>
            <ul className="space-y-2">
              {services.map(s => (
                <li key={s.url}>
                  <Link
                    href={s.url}
                    className="text-xs sm:text-sm text-gray-300 hover:text-yellow-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-yellow-400 group-hover:translate-x-1 transition-all shrink-0" />
                    <span>{s.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: All 8 Service Areas & Quick Info */}
          <div>
            <h2 className="text-base font-bold text-white uppercase tracking-wider mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#1363DF]"></span>
              Areas We Serve
            </h2>
            <ul className="space-y-2">
              {locations.map(loc => (
                <li key={loc.url}>
                  <Link
                    href={loc.url}
                    className="text-sm text-gray-300 hover:text-yellow-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-yellow-400 group-hover:translate-x-1 transition-all shrink-0" />
                    <span>{loc.title}, TX</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/areas-we-serve"
                  className="text-xs font-semibold text-blue-300 hover:text-white transition inline-block pt-1"
                >
                  All Crossroads service areas &rarr;
                </Link>
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t border-gray-800">
              <div className="flex flex-wrap gap-3 text-xs font-medium">
                <Link href="/faq" className="text-gray-300 hover:text-white">
                  Gutter FAQ
                </Link>
                <span className="text-gray-600">•</span>
                <Link href="/blog" className="text-gray-300 hover:text-white">
                  Care Blog
                </Link>
                <span className="text-gray-600">•</span>
                <Link href="/contact" className="text-gray-300 hover:text-white">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          {/* Col 4: Google Map on Footer */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
              Find Us In Victoria, TX
            </h2>
            <p className="text-xs text-gray-300">
              Locally based in Victoria, Texas. Serving Victoria County and the Golden Crescent region.
            </p>

            {/* Embedded Google Map */}
            <div className="relative w-full h-48 rounded-xl overflow-hidden shadow-lg border border-gray-700/80 bg-gray-900 group">
              <iframe
                title="Crossroads Gutter Cleaning Victoria Google Map"
                src="https://maps.google.com/maps?q=Crossroads+Gutter+Cleaning+Victoria,+Victoria,+TX&t=&z=12&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full opacity-90 group-hover:opacity-100 transition-opacity"
              />
              <a
                href="https://maps.app.goo.gl/QkwzsCMjsAGWDP397"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-2 right-2 bg-[#1363DF] hover:bg-[#0D47A1] text-white text-[11px] font-bold py-1.5 px-3 rounded-lg shadow flex items-center gap-1 transition"
              >
                <span>View Full Map</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>

            <a
              href="https://maps.app.goo.gl/QkwzsCMjsAGWDP397"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-yellow-400 hover:text-yellow-300 font-semibold"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Crossroads Gutter Cleaning Victoria on Google Maps</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-300">
          <div>
            © {new Date().getFullYear()} Crossroads Gutter Cleaning Victoria. All Rights Reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/gutter-cleaning" className="hover:text-white transition">
              Services
            </Link>
            <Link href="/areas-we-serve" className="hover:text-white transition">
              Service Areas
            </Link>
            <Link href="/faq" className="hover:text-white transition">
              FAQ
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition">
              XML Sitemap
            </Link>
            <Link href="/contact" className="hover:text-white transition">
              Contact
            </Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="w-10 h-10 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-gray-900 flex items-center justify-center font-bold shadow-md hover:scale-105 transition-all cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
