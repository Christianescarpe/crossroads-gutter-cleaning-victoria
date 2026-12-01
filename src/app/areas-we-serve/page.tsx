import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { MapPin, ArrowRight } from 'lucide-react';
import pagesData from '@/data/pages.json';
import { LOCATION_URLS, cleanSeoTitle } from '@/lib/data';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';

// Homepage components (Image 1 design)
import HeroBanner from '@/components/home/HeroBanner';
import ServicesGrid from '@/components/home/ServicesGrid';
import EstimateFormCard from '@/components/home/EstimateFormCard';
import BlogHighlights from '@/components/home/BlogHighlights';
import SheetContentSection from '@/components/home/SheetContentSection';

const areasData = pagesData.find(p => p.url === '/areas-we-serve')!;
const locations = pagesData.filter(p => LOCATION_URLS.includes(p.url));
const areasTitle = cleanSeoTitle(areasData.seoTitle);

export const metadata: Metadata = buildPageMetadata({
  title: areasTitle,
  description: areasData.metaDescription,
  path: '/areas-we-serve',
  keywords: areasData.focusKeywords.split(';').map(k => k.trim()),
});

const areasJsonLd = buildWebPageSchema({
  title: areasTitle,
  description: areasData.metaDescription,
  path: '/areas-we-serve',
  type: 'CollectionPage',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Areas We Serve', path: '/areas-we-serve' },
  ],
});

export default function AreasWeServePage() {
  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(areasJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* 1. HeroBanner with breadcrumb and exact H1 */}
      <HeroBanner
        page={areasData}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Areas We Serve' },
        ]}
      />

      {/* 2. Service Areas Directory Grid */}
      <section className="py-16 bg-[#F4F7FC] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs sm:text-sm font-bold text-[#1363DF] uppercase tracking-wider block mb-2">
              Crossroads Gutter Cleaning Victoria
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#081C38] tracking-tight">
              Victoria &amp; Golden Crescent Service Areas
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {locations.map(loc => (
              <div
                key={loc.url}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#1363DF] transition-all flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1363DF] flex items-center justify-center mb-4 group-hover:bg-[#1363DF] group-hover:text-white transition-colors">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg text-[#081C38] mb-2 group-hover:text-[#1363DF] transition-colors">
                    {loc.title}, TX
                  </h3>
                  <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed mb-6">
                    {loc.metaDescription}
                  </p>
                </div>

                <div>
                  <Link
                    href={loc.url}
                    className="inline-flex items-center justify-between w-full bg-[#081C38] hover:bg-[#1363DF] text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow"
                  >
                    <span>Gutter Cleaning in {loc.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services Grid */}
      <ServicesGrid />

      {/* 4. Full Service Area Content & GEO Q&A */}
      <SheetContentSection contentHtml={areasData.contentHtml} />

      {/* 5. Direct Phone Estimate Callout */}
      <EstimateFormCard />

      {/* 6. Blog Highlights */}
      <BlogHighlights />
    </div>
  );
}
