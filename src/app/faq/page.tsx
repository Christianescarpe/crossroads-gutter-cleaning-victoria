import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { HelpCircle, ChevronRight } from 'lucide-react';
import pagesData from '@/data/pages.json';
import { extractH1, cleanSeoTitle } from '@/lib/data';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';
import BlueEstimateSection from '@/components/service/BlueEstimateSection';
import FaqAccordion from '@/components/faq/FaqAccordion';

const faqData = pagesData.find(p => p.url === '/faq')!;
const faqTitle = cleanSeoTitle(faqData.seoTitle);

export const metadata: Metadata = buildPageMetadata({
  title: faqTitle,
  description: faqData.metaDescription,
  path: '/faq',
  keywords: faqData.focusKeywords
    ? faqData.focusKeywords.split(';').map(k => k.trim())
    : [],
});

// Per current Google Search guidelines (Aug 2023+), FAQPage rich results are restricted to
// authoritative government and health sites. We use WebPage + BreadcrumbList schema here.
const faqJsonLd = buildWebPageSchema({
  title: faqTitle,
  description: faqData.metaDescription,
  path: '/faq',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq' },
  ],
});

export default function FAQPage() {
  const h1Text = extractH1(
    faqData.contentHtml,
    'Frequently Asked Gutter Cleaning Questions in Victoria, TX'
  );

  const faqs = [
    {
      q: 'How often should gutters be cleaned in Victoria, TX?',
      a: 'For most homes in Victoria, we recommend cleaning gutters at least twice per year: once in late spring (April–May) after live oaks drop fibrous pollen catkins, and again in late autumn (November–December) after pecan leaf and husk drop. Homes beneath heavy overhanging tree canopies benefit from quarterly service.',
    },
    {
      q: 'What happens if I neglect my gutters in South Texas?',
      a: 'Neglected gutters accumulate heavy organic compost and shingle granules. During Gulf Coast downpours, obstructed gutters overflow and dump hundreds of gallons of water directly beside your slab foundation. In Victoria’s expansive clay ("black gumbo") soil, localized saturation causes uneven soil swelling, slab movement, fascia wood rot, and pest breeding.',
    },
    {
      q: 'Do you clear the downspouts as part of every gutter cleaning?',
      a: 'Yes. Every complete gutter cleaning service includes downspout clearing and water flow testing. We clear drop outlets by hand, auger stubborn elbow plugs, and flush vertical leaders to verify unobstructed discharge away from your foundation.',
    },
    {
      q: 'Can you unclog underground downspout drainage lines?',
      a: 'Yes, we snake and flush downspout connections leading into subterranean drain pipes to dislodge accumulated silt, leaves, and minor obstructions.',
    },
    {
      q: 'Do I still need maintenance if I have gutter guards installed?',
      a: 'High-quality stainless-steel micro-mesh gutter guards dramatically reduce interior leaf and twig clogs, especially under oak and pecan trees. However, fine pollen dust and shingle grit can gradually coat screen pores, so periodic surface brushing and rinsing keeps water intake at full capacity.',
    },
    {
      q: 'How do you clean gutters without splattering mud on siding and landscaping?',
      a: 'Rather than blasting wet muck across your exterior walls and flowerbeds with leaf blowers or high-pressure wands, our technicians scoop debris by hand directly into collection buckets, flush the clean channels with controlled water flow, and bag all debris for ground-level cleanup.',
    },
    {
      q: 'Do you inspect gutter pitch, seams, and brackets during cleanouts?',
      a: 'Every visit includes a visual check of gutter slope (approximately 1/4 inch fall per 10 feet), mitered corner seals, and fascia hanger tightness so you know right away if any loose brackets or leaking seams need repair.',
    },
    {
      q: 'Which towns near Victoria do you serve?',
      a: 'From Victoria, TX, we serve homeowners and commercial property managers across Victoria County and the Golden Crescent, including Port Lavaca, Cuero, Edna, Goliad, Bloomington, Inez, and Hallettsville.',
    },
  ];

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* Top Banner with exact H1 */}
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
            <span className="text-yellow-400 font-bold">FAQ</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-yellow-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <HelpCircle className="w-4 h-4" />
            <span>Victoria Gutter Maintenance Answers</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            {h1Text}
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            {faqData.metaDescription}
          </p>
        </div>
      </section>

      {/* Crawl-friendly Accordion Section (all answers present in SSR DOM) */}
      <section className="py-16 lg:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#081C38] mb-8">
          Common Homeowner &amp; Commercial Gutter Questions
        </h2>
        <FaqAccordion faqs={faqs} />

        {/* Helpful Resources & Internal Links */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#F4F7FC] border border-gray-200 prose-custom">
          <h2 className="!mt-0">Additional Roof Drainage Resources</h2>
          <p>
            Explore our complete{' '}
            <Link href="/gutter-cleaning">professional gutter cleaning services</Link>,{' '}
            <Link href="/downspout-cleaning">downspout snaking and flushing</Link>,{' '}
            <Link href="/gutter-repair">gutter bracket and seam repair</Link>, or read seasonal guides on our{' '}
            <Link href="/blog">Victoria gutter maintenance blog</Link>. To speak directly with a specialist, visit our{' '}
            <Link href="/contact">contact page</Link> or call{' '}
            <a href="tel:+13615791699">+13615791699</a>.
          </p>
          <p className="!mb-0">
            For federal stormwater best practices, review the{' '}
            <a
              href="https://www.epa.gov/soakuptherain"
              target="_blank"
              rel="noopener noreferrer"
            >
              U.S. Environmental Protection Agency Soak Up the Rain program
            </a>{' '}
            on managing residential roof runoff and preventing soil erosion.
          </p>
        </div>
      </section>

      {/* Blue Estimate Callout */}
      <BlueEstimateSection defaultService="Gutter Cleaning" />
    </div>
  );
}
