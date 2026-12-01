import type { MetadataRoute } from 'next';
import pagesData from '@/data/pages.json';
import blogsData from '@/data/blogs.json';
import { SERVICE_URLS, LOCATION_URLS } from '@/lib/data';
import { SITE_URL, LAST_MODIFIED_ISO, getHeroImageForUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const seen = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];

  for (const page of pagesData) {
    const canonicalUrl = page.url === '/' ? SITE_URL : `${SITE_URL}${page.url}`;
    if (seen.has(canonicalUrl)) continue;
    seen.add(canonicalUrl);

    let priority = 0.8;
    if (page.url === '/') priority = 1.0;
    else if (SERVICE_URLS.includes(page.url)) priority = 0.9;
    else if (LOCATION_URLS.includes(page.url)) priority = 0.85;

    const hero = getHeroImageForUrl(page.url);

    entries.push({
      url: canonicalUrl,
      lastModified: LAST_MODIFIED_ISO,
      changeFrequency: 'weekly',
      priority,
      images: [`${SITE_URL}${hero.src}`],
    });
  }

  const blogIndexUrl = `${SITE_URL}/blog`;
  if (!seen.has(blogIndexUrl)) {
    seen.add(blogIndexUrl);
    entries.push({
      url: blogIndexUrl,
      lastModified: LAST_MODIFIED_ISO,
      changeFrequency: 'weekly',
      priority: 0.8,
      images: [`${SITE_URL}/images/adult-cleaning-leaves-from-gutters-on-a-home.webp`],
    });
  }

  for (const post of blogsData) {
    const postUrl = `${SITE_URL}${post.url}`;
    if (seen.has(postUrl)) continue;
    seen.add(postUrl);

    const hero = getHeroImageForUrl(post.url);
    entries.push({
      url: postUrl,
      lastModified: LAST_MODIFIED_ISO,
      changeFrequency: 'monthly',
      priority: 0.7,
      images: [`${SITE_URL}${hero.src}`],
    });
  }

  return entries;
}
