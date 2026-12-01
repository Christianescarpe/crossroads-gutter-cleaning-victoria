import type { Metadata } from "next";
import "./globals.css";
import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  SITE_URL,
  BUSINESS_NAME,
  buildOrganizationAndWebsiteSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gutter Cleaning Victoria TX",
    template: "%s",
  },
  description:
    "Professional gutter cleaning in Victoria, TX. Hand debris removal, downspout clearing, and prompt phone estimates from Crossroads Gutter Cleaning Victoria at +13615791699.",
  keywords: [
    "gutter cleaning Victoria",
    "gutter cleaning Victoria TX",
    "gutter cleaners Victoria TX",
    "gutter cleaning services Victoria",
    "professional gutter cleaning Victoria",
    "residential gutter cleaning Victoria TX",
    "commercial gutter cleaning Victoria TX",
    "gutter maintenance Victoria TX",
  ],
  authors: [{ name: BUSINESS_NAME, url: SITE_URL }],
  creator: BUSINESS_NAME,
  publisher: BUSINESS_NAME,
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: BUSINESS_NAME,
    images: [
      {
        url: `${SITE_URL}/images/man-on-ladder-cleaning-gutters-of-a-suburban-house.webp`,
        width: 1200,
        height: 800,
        alt: "Professional gutter cleaning service in Victoria, TX",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gutter Cleaning Victoria TX",
    description:
      "Professional gutter cleaning in Victoria, TX. Hand debris removal, downspout clearing & prompt estimates. Call +13615791699.",
    images: [
      `${SITE_URL}/images/man-on-ladder-cleaning-gutters-of-a-suburban-house.webp`,
    ],
  },
  verification: {
    google: "f-d4jQMEOBObMxAFfHwLrj3eHarMjBRniLS25HzPhck",
  },
};

const siteJsonLd = buildOrganizationAndWebsiteSchema();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-800 antialiased font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#FDB813] focus:text-gray-950 focus:font-bold focus:px-4 focus:py-2 focus:rounded-lg"
        >
          Skip to main content
        </a>
        <TopBar />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
