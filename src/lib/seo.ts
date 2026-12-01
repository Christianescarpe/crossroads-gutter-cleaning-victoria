import type { Metadata } from 'next';

export const SITE_URL = 'https://www.guttercleaningvictoria.site';
export const BUSINESS_NAME = 'Crossroads Gutter Cleaning Victoria';
export const BUSINESS_PHONE = '+13615791699';
export const BUSINESS_PHONE_DISPLAY = '(361) 579-1699';
export const BUSINESS_MAP_URL = 'https://maps.app.goo.gl/QkwzsCMjsAGWDP397';
export const LAST_MODIFIED_ISO = '2026-12-01';

export const PAGE_HERO_IMAGES: Record<string, { src: string; alt: string }> = {
  '/': {
    src: '/images/man-on-ladder-cleaning-gutters-of-a-suburban-house.webp',
    alt: 'Technician on a stabilized ladder performing gutter cleaning on a home in Victoria, TX',
  },
  '/gutter-cleaning': {
    src: '/images/man-cleans-leaves-from-gutters-in-autumn.webp',
    alt: 'Professional hand gutter cleaning removing oak leaves and debris in Victoria, TX',
  },
  '/downspout-cleaning': {
    src: '/images/rainwater-flowing-from-downspout-on-house-roof.webp',
    alt: 'Unobstructed rainwater flowing cleanly from a residential downspout in Victoria, TX',
  },
  '/gutter-and-downspout-cleaning': {
    src: '/images/pressure-washing-the-black-gutters-of-a-house.webp',
    alt: 'Complete horizontal gutter trough clearing and vertical downspout flushing in Victoria, TX',
  },
  '/clogged-gutter-cleaning': {
    src: '/images/gutters-clogged-with-leaves-and-small-branches.webp',
    alt: 'Roof gutters clogged with oak leaves and branches prior to professional unclogging in Victoria, TX',
  },
  '/gutter-debris-removal': {
    src: '/images/orange-roof-tiles-and-gutter-with-debris.webp',
    alt: 'Clearing compacted pecan leaves, twigs, and organic roof debris from residential gutters in Victoria, TX',
  },
  '/gutter-maintenance': {
    src: '/images/man-working-on-gutter-wearing-gloves-and-cap.webp',
    alt: 'Technician performing seasonal preventative gutter maintenance in Victoria County, TX',
  },
  '/gutter-inspection': {
    src: '/images/worker-climbs-ladder-inspecting-building-under-blu.webp',
    alt: 'Gutter specialist inspecting roofline pitch, seams, and fascia brackets in Victoria, TX',
  },
  '/gutter-repair': {
    src: '/images/man-repairing-gutter-with-power-tool-outside-home.webp',
    alt: 'Technician repairing loose gutter brackets and sealing mitered joints on a Victoria, TX home',
  },
  '/gutter-guard-installation': {
    src: '/images/rooftop-gutter-protection-system-on-a-residential.webp',
    alt: 'Micro-mesh leaf protection gutter guard system installed on a residential roof in Victoria, TX',
  },
  '/gutter-guard-cleaning': {
    src: '/images/man-cleaning-gutters-with-vacuum-and-safety-gloves.webp',
    alt: 'Specialist brushing pollen catkins and shingle silt off gutter guard screens in Victoria, TX',
  },
  '/commercial-gutter-cleaning': {
    src: '/images/male-technician-in-blue-uniform-climbing-ladder-on.webp',
    alt: 'Uniformed technician accessing commercial building roofline for gutter maintenance in Victoria, TX',
  },
  '/residential-gutter-cleaning': {
    src: '/images/adult-cleaning-leaves-from-gutters-on-a-home.webp',
    alt: 'Careful hand residential gutter cleaning protecting home foundation and landscaping in Victoria, TX',
  },
  '/roof-and-gutter-cleaning': {
    src: '/images/brown-leaves-collect-on-rooftop-near-path.webp',
    alt: 'Clearing accumulated tree leaves from roof valleys and gutter channels in Victoria, TX',
  },
  '/emergency-gutter-cleaning': {
    src: '/images/fixing-ladder-on-a-rooftop-on-bright-day.webp',
    alt: 'Rapid-response technician securing ladder for emergency storm gutter clearing in Victoria, TX',
  },
  '/areas-we-serve': {
    src: '/images/silver-gutter-system-on-a-brown-roof.webp',
    alt: 'Clean residential seamless gutter system serving Victoria and Texas Crossroads communities',
  },
  '/faq': {
    src: '/images/man-cleaning-gutters-on-house-with-vacuum.webp',
    alt: 'Professional gutter cleaning equipment and roofline care in Victoria, TX',
  },
  '/contact': {
    src: '/images/workman-climbing-aluminum-ladder-wearing-blue-pant.webp',
    alt: 'Crossroads Gutter Cleaning Victoria technician ready for residential and commercial service',
  },
  '/victoria': {
    src: '/images/house-exterior-detail-with-autumn-leaves.webp',
    alt: 'Residential roofline and gutter cleaning service in Victoria, TX',
  },
  '/port-lavaca': {
    src: '/images/silver-gutter-system-on-a-brown-roof.webp',
    alt: 'Corrosion-resistant coastal gutter maintenance for homes in Port Lavaca, TX',
  },
  '/cuero': {
    src: '/images/adult-cleaning-leaves-from-gutters-on-a-home.webp',
    alt: 'Gutter debris removal under mature live oak and pecan trees in Cuero, TX',
  },
  '/edna': {
    src: '/images/rainwater-flowing-from-downspout-on-house-roof.webp',
    alt: 'Downspout flushing and rainwater drainage care for homes in Edna, TX',
  },
  '/goliad': {
    src: '/images/man-working-on-gutter-wearing-gloves-and-cap.webp',
    alt: 'Careful hand gutter cleaning for historic and rural properties in Goliad, TX',
  },
  '/bloomington': {
    src: '/images/ladder-on-concrete-and-grass-on-a-sunny-day.webp',
    alt: 'Ladder-safe residential gutter and downspout cleaning in Bloomington, TX',
  },
  '/inez': {
    src: '/images/man-using-red-power-drill-to-install-gutter-on-met.webp',
    alt: 'Custom estate and ranch roofline gutter maintenance in Inez, TX',
  },
  '/hallettsville': {
    src: '/images/gutter-cleaning-with-brush-and-pole-in-suburbia.webp',
    alt: 'Seasonal leaf clearing and downspout maintenance in Hallettsville, TX',
  },
};

export const BLOG_POST_IMAGES: Record<string, { src: string; alt: string }> = {
  '/blog/how-often-should-you-clean-gutters-victoria': {
    src: '/images/adult-cleaning-leaves-from-gutters-on-a-home.webp',
    alt: 'Homeowner seasonal gutter cleaning schedule for spring oak pollen and fall pecan leaves in Victoria, TX',
  },
  '/blog/signs-gutters-are-clogged-victoria': {
    src: '/images/gutters-clogged-with-leaves-and-small-branches.webp',
    alt: 'Warning signs of gutters clogged with wet leaves and branches on a Victoria, TX home',
  },
  '/blog/hurricane-storm-gutter-prep-victoria': {
    src: '/images/rainwater-flowing-from-downspout-on-house-roof.webp',
    alt: 'Heavy storm rainwater draining smoothly through a clean downspout in South Texas',
  },
  '/blog/gutter-guards-vs-manual-cleaning-victoria': {
    src: '/images/rooftop-gutter-protection-system-on-a-residential.webp',
    alt: 'Comparison of micro-mesh gutter guards and manual gutter cleaning on a residential roof',
  },
  '/blog/live-oak-catkins-pecan-gutter-debris-victoria': {
    src: '/images/autumn-leaves-on-a-city-park-bench.webp',
    alt: 'Seasonal live oak catkins and autumn pecan foliage that accumulate in Victoria, TX gutters',
  },
  '/blog/downspout-maintenance-guide-victoria': {
    src: '/images/drainpipe-next-to-building-overlooking-green-grass.webp',
    alt: 'Vertical exterior downspout pipe directing roof runoff away from a building foundation',
  },
  '/blog/how-clean-gutters-prevent-foundation-damage': {
    src: '/images/water-splashes-abstractly-in-sunlight-with-buildin.webp',
    alt: 'Managing roof rainwater runoff to protect concrete slab foundations in Victoria expansive clay soil',
  },
  '/blog/roof-valley-debris-moss-clearing-victoria': {
    src: '/images/brown-leaves-collect-on-rooftop-near-path.webp',
    alt: 'Leaves and organic debris collected in a residential roof valley before gentle clearing',
  },
  '/blog/gutter-cleaning-cost-guide-victoria': {
    src: '/images/gutter-cleaning-with-brush-and-pole-in-suburbia.webp',
    alt: 'Professional gutter cleaning equipment used on single-story and two-story Victoria, TX homes',
  },
  '/blog/gutter-cleaning-ladder-safety-diy-risks': {
    src: '/images/workman-climbing-aluminum-ladder-wearing-blue-pant.webp',
    alt: 'Trained technician practicing three-point ladder safety while accessing residential gutters',
  },
};

export function getHeroImageForUrl(url: string): { src: string; alt: string } {
  return (
    PAGE_HERO_IMAGES[url] ||
    BLOG_POST_IMAGES[url] || {
      src: '/images/man-on-ladder-cleaning-gutters-of-a-suburban-house.webp',
      alt: 'Professional gutter cleaning service in Victoria, TX',
    }
  );
}

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: 'website' | 'article';
  image?: { src: string; alt: string };
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = 'website',
  image,
}: BuildMetadataOptions): Metadata {
  const canonicalUrl = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  const resolvedImage = image || getHeroImageForUrl(path);
  const absoluteImageUrl = `${SITE_URL}${resolvedImage.src}`;

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: BUSINESS_NAME,
      locale: 'en_US',
      type,
      images: [
        {
          url: absoluteImageUrl,
          width: 1200,
          height: 800,
          alt: resolvedImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteImageUrl],
    },
  };
}

export function buildOrganizationAndWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'HomeAndConstructionBusiness', 'Organization'],
        '@id': `${SITE_URL}/#organization`,
        name: BUSINESS_NAME,
        url: SITE_URL,
        telephone: BUSINESS_PHONE,
        image: `${SITE_URL}/images/man-on-ladder-cleaning-gutters-of-a-suburban-house.webp`,
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Victoria',
          addressRegion: 'TX',
          postalCode: '77901',
          addressCountry: 'US',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 28.834076,
          longitude: -96.9759075,
        },
        hasMap: BUSINESS_MAP_URL,
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '07:00',
            closes: '18:00',
          },
        ],
        areaServed: [
          { '@type': 'City', name: 'Victoria', containedInPlace: { '@type': 'State', name: 'Texas' } },
          { '@type': 'AdministrativeArea', name: 'Victoria County' },
          { '@type': 'City', name: 'Port Lavaca', containedInPlace: { '@type': 'State', name: 'Texas' } },
          { '@type': 'City', name: 'Cuero', containedInPlace: { '@type': 'State', name: 'Texas' } },
          { '@type': 'City', name: 'Edna', containedInPlace: { '@type': 'State', name: 'Texas' } },
          { '@type': 'City', name: 'Goliad', containedInPlace: { '@type': 'State', name: 'Texas' } },
          { '@type': 'City', name: 'Bloomington', containedInPlace: { '@type': 'State', name: 'Texas' } },
          { '@type': 'City', name: 'Inez', containedInPlace: { '@type': 'State', name: 'Texas' } },
          { '@type': 'City', name: 'Hallettsville', containedInPlace: { '@type': 'State', name: 'Texas' } },
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: BUSINESS_PHONE,
          contactType: 'customer service',
          areaServed: 'US-TX',
          availableLanguage: ['English'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BUSINESS_NAME,
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        inLanguage: 'en-US',
      },
    ],
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildWebPageSchema({
  title,
  description,
  path,
  type = 'WebPage',
  breadcrumbs,
}: {
  title: string;
  description: string;
  path: string;
  type?: string;
  breadcrumbs?: Array<{ name: string; path: string }>;
}) {
  const pageUrl = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': type,
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-US',
    },
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push(buildBreadcrumbSchema(breadcrumbs));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildServicePageSchema({
  serviceName,
  title,
  description,
  path,
}: {
  serviceName: string;
  title: string;
  description: string;
  path: string;
}) {
  const pageUrl = `${SITE_URL}${path}`;
  const hero = getHeroImageForUrl(path);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${pageUrl}#service` },
        inLanguage: 'en-US',
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: `${serviceName} in Victoria, TX`,
        serviceType: serviceName,
        description,
        url: pageUrl,
        image: `${SITE_URL}${hero.src}`,
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
        areaServed: [
          { '@type': 'City', name: 'Victoria', containedInPlace: { '@type': 'State', name: 'Texas' } },
          { '@type': 'AdministrativeArea', name: 'Victoria County' },
          { '@type': 'City', name: 'Port Lavaca' },
          { '@type': 'City', name: 'Cuero' },
          { '@type': 'City', name: 'Edna' },
          { '@type': 'City', name: 'Goliad' },
          { '@type': 'City', name: 'Bloomington' },
          { '@type': 'City', name: 'Inez' },
          { '@type': 'City', name: 'Hallettsville' },
        ],
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/gutter-cleaning' },
        { name: serviceName, path },
      ]),
    ],
  };
}

export function buildLocationPageSchema({
  cityName,
  title,
  description,
  path,
}: {
  cityName: string;
  title: string;
  description: string;
  path: string;
}) {
  const pageUrl = `${SITE_URL}${path}`;
  const hero = getHeroImageForUrl(path);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        mainEntity: { '@id': `${pageUrl}#service` },
        inLanguage: 'en-US',
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: `Gutter Cleaning in ${cityName}, TX`,
        serviceType: 'Gutter Cleaning and Downspout Maintenance',
        description,
        url: pageUrl,
        image: `${SITE_URL}${hero.src}`,
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
        areaServed: {
          '@type': 'City',
          name: cityName,
          containedInPlace: { '@type': 'State', name: 'Texas' },
        },
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Areas We Serve', path: '/areas-we-serve' },
        { name: `${cityName}, TX`, path },
      ]),
    ],
  };
}

export function buildBlogPostSchema({
  headline,
  description,
  path,
}: {
  headline: string;
  description: string;
  path: string;
}) {
  const pageUrl = `${SITE_URL}${path}`;
  const hero = getHeroImageForUrl(path);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: headline,
        description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${pageUrl}#article` },
        inLanguage: 'en-US',
      },
      {
        '@type': 'BlogPosting',
        '@id': `${pageUrl}#article`,
        headline,
        description,
        url: pageUrl,
        image: `${SITE_URL}${hero.src}`,
        datePublished: '2026-09-23',
        dateModified: LAST_MODIFIED_ISO,
        author: {
          '@id': `${SITE_URL}/#organization`,
        },
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        mainEntityOfPage: {
          '@id': `${pageUrl}#webpage`,
        },
        inLanguage: 'en-US',
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: headline, path },
      ]),
    ],
  };
}
