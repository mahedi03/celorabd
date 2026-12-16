import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import SiteChrome from "@/components/layout/SiteChrome";
import FirebaseAnalytics from "@/components/shared/FirebaseAnalytics";
import { SITE_INFO } from "@/lib/site-data";
import "@/styles/globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#001222",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.domain),
  icons: {
    icon: [
      { url: "/icon.png", sizes: "64x64", type: "image/png" },
      { url: "/assets/logo/celero-logo.webp", type: "image/webp" },
    ],
    shortcut: "/icon.png",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  title: {
    default: "Celero Group | Technology-Driven Distribution & Digital Platforms",
    template: "%s | Celero Group",
  },
  description:
    "Celero Group is a technologically advanced distribution, delivery, online, and digital platform management conglomerate in Bangladesh — spanning Celero Lives, Shetu Digital, and Pure Lives.",
  keywords: [
    "Celero Group",
    "Celero Limited",
    "Celero BD",
    "Celero Lives",
    "Shetu Digital",
    "Pure Lives",
    "Bangladesh distribution",
    "Digital Financial Services",
    "Nagad distributor",
    "Rezaul Hossain",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_INFO.domain,
    siteName: "Celero Group",
    title: "Celero Group | Technology-Driven Distribution & Digital Platforms",
    description:
      "Nationwide distribution, digital financial services, Micro-SME commerce, and safe food solutions across Bangladesh.",
    images: [
      {
        url: "/assets/hero/hero-banner.webp",
        width: 1200,
        height: 630,
        alt: "Celero Group — Nationwide Technology-Driven Distribution",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Celero Group | Technology-Driven Distribution & Digital Platforms",
    description:
      "Nationwide distribution, digital financial services, Micro-SME commerce, and safe food solutions across Bangladesh.",
    images: ["/assets/hero/hero-banner.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_INFO.domain}/#organization`,
      name: SITE_INFO.legalName,
      alternateName: SITE_INFO.name,
      url: SITE_INFO.domain,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_INFO.domain}${SITE_INFO.logo}`,
      },
      telephone: SITE_INFO.phone,
      email: SITE_INFO.email,
      sameAs: [SITE_INFO.linkedin],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Apt: 2A, House: 63, Road: 1, Block: I, Banani",
        addressLocality: "Dhaka",
        postalCode: "1213",
        addressCountry: "BD",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_INFO.domain}/#website`,
      url: SITE_INFO.domain,
      name: SITE_INFO.name,
      publisher: {
        "@id": `${SITE_INFO.domain}/#organization`,
      },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={montserrat.variable} suppressHydrationWarning>
      <body
        className="min-h-screen bg-canvas text-ink antialiased"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
        />
        <FirebaseAnalytics />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
