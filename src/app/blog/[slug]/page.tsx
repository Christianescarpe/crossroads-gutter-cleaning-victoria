import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, ArrowLeft, ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import blogsData from '@/data/blogs.json';
import { extractH1, stripH1, cleanSeoTitle } from '@/lib/data';
import {
  buildPageMetadata,
  buildBlogPostSchema,
  getHeroImageForUrl,
} from '@/lib/seo';
import BlueEstimateSection from '@/components/service/BlueEstimateSection';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogsData.map(b => ({
    slug: b.url.replace('/blog/', ''),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const targetUrl = `/blog/${slug}`;
  const post = blogsData.find(b => b.url === targetUrl);

  if (!post) {
    return {
      title: 'Blog Post Not Found',
      robots: { index: false, follow: true },
    };
  }

  const cleanedTitle = cleanSeoTitle(post.seoTitle);

  return buildPageMetadata({
    title: cleanedTitle,
    description: post.metaDescription,
    path: targetUrl,
    type: 'article',
    keywords: post.focusKeywords
      ? post.focusKeywords.split(';').map(k => k.trim())
      : [],
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const targetUrl = `/blog/${slug}`;
  const postIndex = blogsData.findIndex(b => b.url === targetUrl);
  const post = postIndex >= 0 ? blogsData[postIndex] : undefined;

  if (!post) {
    notFound();
  }

  const h1Text = extractH1(post.contentHtml, post.title);
  const cleanedContent = stripH1(post.contentHtml);
  const heroImage = getHeroImageForUrl(post.url);
  const blogSchema = buildBlogPostSchema({
    headline: h1Text,
    description: post.metaDescription,
    path: post.url,
  });

  // Select 3 related articles for contextual internal linking
  const relatedPosts = blogsData
    .filter((_, idx) => idx !== postIndex)
    .slice(0, 3);

  return (
    <article className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogSchema).replace(/</g, '\\u003c'),
        }}
      />

      {/* Article Header Banner with exact H1 */}
      <section className="bg-[#081C38] text-white py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-semibold text-gray-400 mb-6 uppercase tracking-wider"
          >
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <Link href="/blog" className="hover:text-white transition">
              Blog
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-yellow-400 truncate max-w-xs">{post.title}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-6">
            {h1Text}
          </h1>

          <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6 font-light">
            {post.metaDescription}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 pt-4 border-t border-gray-800">
            <span className="flex items-center gap-1.5 text-yellow-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              Crossroads Gutter Cleaning Victoria
            </span>
            <span>•</span>
            <span>Victoria, TX</span>
            <span>•</span>
            <a
              href="tel:+13615791699"
              className="text-white hover:text-yellow-400 transition font-bold"
            >
              Call +13615791699
            </a>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Featured Article Image */}
        <div className="relative w-full h-64 sm:h-96 rounded-2xl overflow-hidden mb-10 shadow-md bg-gray-100">
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        {/* Full HTML Content without duplicate H1 */}
        <div
          className="prose-custom"
          dangerouslySetInnerHTML={{ __html: cleanedContent }}
        />

        {/* Related Guides Section */}
        <section className="mt-14 pt-10 border-t border-gray-200">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#081C38] mb-6">
            Related Victoria Gutter Maintenance Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedPosts.map(rel => (
              <Link
                key={rel.url}
                href={rel.url}
                className="p-5 rounded-2xl bg-[#F4F7FC] hover:bg-blue-50 border border-gray-200 hover:border-[#1363DF] transition flex flex-col justify-between group"
              >
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-[#081C38] group-hover:text-[#1363DF] mb-2">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-gray-600 line-clamp-2">
                    {rel.metaDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1363DF] mt-4">
                  Read Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Back to Blog button */}
        <div className="mt-10 pt-8 border-t border-gray-100 flex items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1363DF] hover:text-[#081C38] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all guides</span>
          </Link>

          <a
            href="tel:+13615791699"
            className="inline-flex items-center gap-2 bg-[#FDB813] hover:bg-[#E5A30B] text-gray-950 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow transition"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call +13615791699</span>
          </a>
        </div>
      </div>

      {/* Blue Estimate Section */}
      <BlueEstimateSection />
    </article>
  );
}
