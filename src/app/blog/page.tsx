import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen, ChevronRight } from 'lucide-react';
import blogsData from '@/data/blogs.json';
import {
  buildPageMetadata,
  buildWebPageSchema,
  getHeroImageForUrl,
} from '@/lib/seo';
import BlueEstimateSection from '@/components/service/BlueEstimateSection';

const blogTitle = 'Gutter Cleaning & Roofline Care Blog Victoria TX';
const blogDescription =
  'Expert guides on gutter cleaning frequency, warning signs of clogged downspouts, South Texas hurricane prep, and foundation protection in Victoria, TX.';

export const metadata: Metadata = buildPageMetadata({
  title: blogTitle,
  description: blogDescription,
  path: '/blog',
  keywords: [
    'gutter cleaning blog Victoria TX',
    'how often to clean gutters Victoria TX',
    'clogged gutter warning signs',
    'hurricane gutter prep South Texas',
  ],
});

const blogIndexJsonLd = buildWebPageSchema({
  title: blogTitle,
  description: blogDescription,
  path: '/blog',
  type: 'CollectionPage',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
  ],
});

export default function BlogListingPage() {
  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogIndexJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* Top Banner */}
      <section className="bg-[#081C38] text-white py-16 lg:py-20 relative overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-xs font-semibold text-gray-400 mb-4 uppercase tracking-wider"
          >
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-yellow-400 font-bold">Blog</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-yellow-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <BookOpen className="w-4 h-4" />
            <span>Victoria Gutter Advice &amp; Insights</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Crossroads Gutter Care Blog
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            {blogDescription}
          </p>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#081C38] tracking-tight">
            All Victoria Gutter Cleaning &amp; Roofline Guides
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogsData.map((post, idx) => {
            const img = getHeroImageForUrl(post.url);
            return (
              <article
                key={post.url}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 bg-[#1363DF] text-white text-xs font-bold py-1 px-3 rounded-full shadow">
                      Guide #{idx + 1}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-bold text-lg text-[#081C38] group-hover:text-[#1363DF] transition-colors line-clamp-2 mb-3">
                      <Link href={post.url}>{post.title}</Link>
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 line-clamp-3 leading-relaxed mb-4">
                      {post.metaDescription}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-gray-100 mt-2">
                  <Link
                    href={post.url}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#081C38] group-hover:text-[#1363DF] transition"
                  >
                    <span>Read {post.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Blue Estimate Section */}
      <BlueEstimateSection />
    </div>
  );
}
