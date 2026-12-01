import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MapPin, ArrowRight } from 'lucide-react';
import pagesData from '@/data/pages.json';
import { PageItem, LOCATION_URLS, cleanSeoTitle } from '@/lib/data';
import {
  buildPageMetadata,
  buildServicePageSchema,
  buildLocationPageSchema,
} from '@/lib/seo';

// Service components (Image 2 design)
import ServiceHero from '@/components/service/ServiceHero';
import BlueEstimateSection from '@/components/service/BlueEstimateSection';
import ServiceContentRenderer from '@/components/service/ServiceContentRenderer';

// Homepage components (Image 1 design)
import HeroBanner from '@/components/home/HeroBanner';
import ServicesGrid from '@/components/home/ServicesGrid';
import EstimateFormCard from '@/components/home/EstimateFormCard';
import BlogHighlights from '@/components/home/BlogHighlights';
import SheetContentSection from '@/components/home/SheetContentSection';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const excluded = ['/', '/faq', '/areas-we-serve', '/contact', '/blog'];
  return pagesData
    .filter(p => !excluded.includes(p.url))
    .map(p => ({
      slug: p.url.replace(/^\//, ''),
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = pagesData.find(p => p.url === `/${slug}`);

  if (!page) {
    return {
      title: 'Page Not Found',
      robots: { index: false, follow: true },
    };
  }

  const cleanedTitle = cleanSeoTitle(page.seoTitle);

  return buildPageMetadata({
    title: cleanedTitle,
    description: page.metaDescription,
    path: `/${slug}`,
    keywords: page.focusKeywords
      ? page.focusKeywords.split(';').map(k => k.trim())
      : [],
  });
}

export default async function DynamicServiceOrLocationPage({ params }: PageProps) {
  const { slug } = await params;
  const page = pagesData.find(p => p.url === `/${slug}`) as PageItem | undefined;

  if (!page) {
    notFound();
  }

  const isLocationPage = LOCATION_URLS.includes(page.url);
  const cleanedTitle = cleanSeoTitle(page.seoTitle);
  const allLocations = pagesData.filter(p => LOCATION_URLS.includes(p.url));

  if (isLocationPage) {
    const locationSchema = buildLocationPageSchema({
      cityName: page.title,
      title: cleanedTitle,
      description: page.metaDescription,
      path: page.url,
    });

    return (
      <div className="bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(locationSchema).replace(/</g, '\\u003c'),
          }}
        />

        {/* 1. Hero Banner with location breadcrumb, H1, and unique local image */}
        <HeroBanner
          page={page}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Areas We Serve', href: '/areas-we-serve' },
            { label: `${page.title}, TX` },
          ]}
        />

        {/* 2. Services Grid */}
        <ServicesGrid />

        {/* 3. Full location content & local Q&A */}
        <SheetContentSection contentHtml={page.contentHtml} />

        {/* 4. Nearby Crossroads Communities Cross-Links */}
        <section className="py-12 bg-[#F4F7FC] border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#081C38] mb-5">
              Nearby Crossroads Communities We Also Serve
            </h2>
            <div className="flex flex-wrap gap-3">
              {allLocations
                .filter(loc => loc.url !== page.url)
                .map(loc => (
                  <Link
                    key={loc.url}
                    href={loc.url}
                    className="inline-flex items-center gap-2 bg-white hover:bg-[#1363DF] text-[#081C38] hover:text-white border border-gray-200 px-4 py-2.5 rounded-xl text-sm font-semibold transition shadow-sm"
                  >
                    <MapPin className="w-4 h-4 text-[#1363DF] group-hover:text-white shrink-0" />
                    <span>Gutter Cleaning {loc.title}, TX</span>
                  </Link>
                ))}
              <Link
                href="/areas-we-serve"
                className="inline-flex items-center gap-1.5 bg-[#081C38] hover:bg-[#1363DF] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition shadow-sm"
              >
                <span>All Service Areas</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Direct Phone Estimate Callout */}
        <EstimateFormCard />

        {/* 6. Blog Highlights */}
        <BlogHighlights />
      </div>
    );
  }

  const serviceSchema = buildServicePageSchema({
    serviceName: page.title,
    title: cleanedTitle,
    description: page.metaDescription,
    path: page.url,
  });

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, '\\u003c'),
        }}
      />

      {/* 1. Service Hero with breadcrumb, exact H1, and service-specific image */}
      <ServiceHero page={page} />

      {/* 2. Services Grid */}
      <ServicesGrid currentUrl={page.url} />

      {/* 3. Service Content & GEO Q&A */}
      <ServiceContentRenderer htmlContent={page.contentHtml} />

      {/* 4. Local Service Areas Available for This Service */}
      <section className="py-12 bg-[#F4F7FC] border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#081C38] mb-3">
            {page.title} Available Across Victoria &amp; the Crossroads
          </h2>
          <p className="text-sm text-gray-600 mb-5">
            Crossroads Gutter Cleaning Victoria provides {page.title.toLowerCase()} for residential and commercial properties throughout Victoria County and neighboring towns:
          </p>
          <div className="flex flex-wrap gap-2.5">
            {allLocations.map(loc => (
              <Link
                key={loc.url}
                href={loc.url}
                className="inline-flex items-center gap-1.5 bg-white hover:bg-[#1363DF] text-[#081C38] hover:text-white border border-gray-200 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition shadow-sm"
              >
                <MapPin className="w-3.5 h-3.5 text-[#1363DF]" />
                <span>{loc.title}, TX</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bright Blue Phone Estimate Callout */}
      <BlueEstimateSection defaultService={page.title} />
    </div>
  );
}
