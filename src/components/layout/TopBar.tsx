import React from 'react';
import { Phone, Clock, MapPin } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="bg-[#081C38] text-gray-200 text-xs py-2 px-4 border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-yellow-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
            Free Upfront Estimates
          </span>
          <span className="hidden sm:inline text-gray-500">|</span>
          <a
            href="tel:+13615791699"
            className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors font-semibold text-white"
          >
            <Phone className="w-3.5 h-3.5 text-yellow-400" />
            +13615791699
          </a>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-1.5 text-gray-300">
            <MapPin className="w-3.5 h-3.5 text-yellow-400" />
            <span>Victoria, TX &amp; Crossroads Area</span>
          </div>
          <span className="hidden md:inline text-gray-600">|</span>
          <div className="flex items-center gap-1.5 text-gray-200">
            <Clock className="w-3.5 h-3.5 text-yellow-400" />
            <span>Mon–Sat: 7:00 AM – 6:00 PM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
