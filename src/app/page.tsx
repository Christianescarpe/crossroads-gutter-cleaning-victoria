import React from 'react';
import type { Metadata } from 'next';
import { getHomePage, cleanSeoTitle } from '@/lib/data';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';
import HeroBanner from '@/components/home/HeroBanner';
import ServicesGrid from '@/components/home/ServicesGrid';
import SheetContentSection from '@/components/home/SheetContentSection';
import EstimateFormCard from '@/components/home/EstimateFormCard';
import BlogHighlights from '@/components/home/BlogHighlights';

const homeData = getHomePage();
const homeTitle = cleanSeoTitle(homeData.seoTitle);

export const metadata: Metadata = buildPageMetadata({
  title: homeTitle,
  description: homeData.metaDescription,
  path: '/',
  keywords: homeData.focusKeywords.split(';').map(k => k.trim()),
});

const homeJsonLd = buildWebPageSchema({
  title: homeTitle,
  description: homeData.metaDescription,
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* 1. Hero Banner with exact H1 and meta description */}
      <HeroBanner />

      {/* 2. Services Grid with all specialist services */}
      <ServicesGrid />

      {/* 3. Full local gutter cleaning guide & GEO Q&A */}
      <SheetContentSection />

      {/* 4. Direct Phone Estimate Callout */}
      <EstimateFormCard />

      {/* 5. Blog Highlights */}
      <BlogHighlights />
    </>
  );
}
