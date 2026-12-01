import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Phone, ArrowRight, Home } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested page could not be found on Crossroads Gutter Cleaning Victoria.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="py-24 bg-[#F4F7FC] min-h-[60vh] flex items-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-[#1363DF] text-xs font-bold uppercase tracking-wider mb-4">
          Error 404
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#081C38] tracking-tight mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-600 text-base sm:text-lg mb-8 max-w-xl mx-auto">
          We couldn&apos;t find the page you were looking for. Explore our Victoria, TX gutter cleaning services below or call our local team directly.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <Link
            href="/"
            className="bg-[#081C38] hover:bg-[#1363DF] text-white font-bold px-6 py-3.5 rounded-xl transition flex items-center gap-2 text-sm sm:text-base shadow"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
          <a
            href="tel:+13615791699"
            className="bg-[#FDB813] hover:bg-[#E5A30B] text-gray-950 font-bold px-6 py-3.5 rounded-xl transition flex items-center gap-2 text-sm sm:text-base shadow"
          >
            <Phone className="w-4 h-4" />
            <span>Call +13615791699</span>
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm font-semibold text-[#1363DF]">
          <Link href="/gutter-cleaning" className="hover:underline inline-flex items-center gap-1">
            Gutter Cleaning Services <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link href="/areas-we-serve" className="hover:underline inline-flex items-center gap-1">
            Areas We Serve <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link href="/faq" className="hover:underline inline-flex items-center gap-1">
            Gutter Care FAQ <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link href="/contact" className="hover:underline inline-flex items-center gap-1">
            Contact Us <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
