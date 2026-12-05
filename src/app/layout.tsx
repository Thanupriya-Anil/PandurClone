import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { siteContent } from "@/data/content";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Preloader } from "@/components/motion/Preloader";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { CustomCursor } from "@/components/motion/CustomCursor";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.brand.siteUrl),
  title: {
    default: `${siteContent.brand.name} — ${siteContent.brand.tagline}`,
    template: `%s | ${siteContent.brand.name}`,
  },
  description: siteContent.brand.shortDescription,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteContent.brand.siteUrl,
    siteName: siteContent.brand.name,
    title: `${siteContent.brand.name} — ${siteContent.brand.tagline}`,
    description: siteContent.brand.shortDescription,
    images: [
      {
        url: siteContent.brand.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteContent.brand.name} — ${siteContent.brand.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteContent.brand.name} — ${siteContent.brand.tagline}`,
    description: siteContent.brand.shortDescription,
    images: [siteContent.brand.ogImage],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteContent.brand.name,
  url: siteContent.brand.siteUrl,
  description: siteContent.brand.shortDescription,
  slogan: siteContent.brand.tagline,
  foundingDate: siteContent.brand.establishedYear,
  email: siteContent.contact.tradeEmail,
  telephone: siteContent.contact.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteContent.contact.addressLines[1],
    addressLocality: siteContent.brand.location,
  },
  sameAs: siteContent.contact.socials.map((s) => s.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream text-espresso">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-caramel focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cream focus:shadow-card"
        >
          {siteContent.accessibility.skipToContent}
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        <SmoothScroll>
          <Preloader />
          <ScrollProgress />
          <CustomCursor />
          <div className="film-grain-overlay" aria-hidden="true" />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
