import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/data/content";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhichOneIsYoursSection } from "@/components/products/WhichOneIsYoursSection";

export const metadata: Metadata = {
  title: siteContent.productsPage.metadata.title,
  description: siteContent.productsPage.metadata.description,
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: `${siteContent.productsPage.metadata.title} | ${siteContent.brand.name}`,
    description: siteContent.productsPage.metadata.description,
    url: "/products",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteContent.productsPage.metadata.title} | ${siteContent.brand.name}`,
    description: siteContent.productsPage.metadata.description,
  },
};

function BittenCookieDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
      <path
        d="M 125.34 22.01 A 82 82 0 1 1 25.68 65.35 Q 54.77 70.29 42.36 48.82 Q 56.69 48.57 59.38 34.49 Q 78.42 50.37 79.79 25.62 Q 91.92 33.25 101.88 22.94 Q 109.12 46.65 125.34 22.01"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="73.5" y="67.5" width="9" height="7.74" rx="2.88" transform="rotate(18 78 72)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      <rect x="114.5" y="60.5" width="7" height="6.02" rx="2.24" transform="rotate(-24 118 64)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      <rect x="57" y="104" width="8" height="6.88" rx="2.56" transform="rotate(40 61 108)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      <rect x="99" y="107" width="10" height="8.6" rx="3.2" transform="rotate(-12 104 112)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      <rect x="134.75" y="96.75" width="6.5" height="5.59" rx="2.08" transform="rotate(30 138 100)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      <rect x="82.25" y="137.25" width="7.5" height="6.45" rx="2.4" transform="rotate(-35 86 141)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      <rect x="123" y="135" width="6" height="5.16" rx="1.92" transform="rotate(12 126 138)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      <rect x="49.25" y="75.25" width="5.5" height="4.73" rx="1.76" transform="rotate(-8 52 78)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProductsPage() {
  const { productsPage, flavours, brand } = siteContent;
  const { editorialCards, fullRange, selector, shelfBanner } = productsPage;

  const productListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${brand.name} — ${productsPage.eyebrow}`,
    itemListElement: flavours.map((flavour, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: `${brand.name} ${flavour.name}`,
        description: flavour.description,
        image: `${brand.siteUrl.replace(/\/$/, "")}${flavour.image}`,
        sku: `PANDUR-${flavour.id.toUpperCase()}`,
        category: "Cookies & Biscuits",
        brand: {
          "@type": "Brand",
          name: brand.name,
        },
        additionalProperty: [
          {
            "@type": "PropertyValue",
            name: "Shelf Life",
            value: flavour.shelfLife,
          },
          {
            "@type": "PropertyValue",
            name: "Case Pack",
            value: flavour.casePack,
          },
          {
            "@type": "PropertyValue",
            name: "Minimum Order Quantity",
            value: flavour.moq,
          },
        ],
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productListSchema) }}
      />

      {/* 0. Hero Banner */}
      <section className="relative overflow-hidden bg-cream px-6 pb-20 pt-36 md:pb-28 md:pt-48">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_0%,var(--color-cream-deep)_0%,transparent_62%)]"
        />
        <span
          aria-hidden="true"
          className="animate-footer-drift pointer-events-none absolute left-[4%] top-[30%] h-16 w-16 text-ink/10"
          style={{ animationDelay: "0s" }}
        >
          <BittenCookieDoodle className="h-full w-full" />
        </span>
        <span
          aria-hidden="true"
          className="animate-footer-drift pointer-events-none absolute right-[8%] top-[24%] h-24 w-24 text-ink/10"
          style={{ animationDelay: "-3.2s" }}
        >
          <BittenCookieDoodle className="h-full w-full" />
        </span>
        <span
          aria-hidden="true"
          className="animate-footer-drift pointer-events-none absolute bottom-[14%] right-[22%] h-12 w-12 text-ink/10"
          style={{ animationDelay: "-5.6s" }}
        >
          <BittenCookieDoodle className="h-full w-full" />
        </span>

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <SplitHeading
            text={productsPage.heading}
            as="h1"
            immediate
            className="text-display font-display font-black text-ink"
          />
          <Reveal as="p" y={18} delay={0.18} className="text-lead mx-auto mt-6 max-w-2xl text-ash">
            {productsPage.subheading}
          </Reveal>
        </div>
      </section>

      {/* 1. 2x2 Editorial Flavour Grid */}
      <section className="relative bg-cream px-6 pb-24 md:pb-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2">
          {editorialCards.map((card) => (
            <article key={card.id} className="group">
              <TiltCard maxTilt={6}>
                <div className={`overflow-hidden rounded-[2rem] ${card.tiltClass}`}>
                  <div
                    className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem]"
                    style={{ backgroundColor: card.sceneBg }}
                  >
                    <Image
                      src={card.sceneImage}
                      alt={`Pandur ${card.name} Cookies — ${card.description}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </TiltCard>

              <div className="mt-6 flex items-start gap-4">
                <div
                  className="ingredient-float mt-1 w-24 shrink-0 overflow-hidden rounded-2xl"
                  style={
                    {
                      "--f-y": card.floatY,
                      "--f-rot": card.floatRot,
                      "--f-scale": card.floatScale,
                      "--f-dur": card.floatDur,
                      "--f-delay": card.floatDelay,
                    } as CSSProperties
                  }
                >
                  <Image
                    src={card.ingredientImage}
                    alt=""
                    aria-hidden="true"
                    width={768}
                    height={512}
                    draggable={false}
                    className="block h-auto w-full select-none"
                  />
                </div>

                <div>
                  <span
                    className="text-eyebrow"
                    style={{ color: card.eyebrowColor }}
                  >
                    {card.eyebrow}
                  </span>
                  <h2 className="text-title mt-2 font-display font-black text-ink">
                    <span className="relative inline-block">
                      {card.name}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 left-0 h-[2px] w-full origin-right scale-x-0 bg-red-deep transition-transform duration-500 ease-[var(--ease-expo)] group-hover:origin-left group-hover:scale-x-100"
                      />
                    </span>
                  </h2>
                  <p className="text-lead mt-2 text-ash">{card.description}</p>
                  <p className="text-eyebrow mt-3 text-ink/65">{card.meta}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. The Full Range Hover Pack Grid */}
      <section className="relative overflow-hidden bg-cream py-24 md:py-40">
        <div className="mx-auto mb-16 max-w-7xl px-6 text-center">
          <h2 className="font-display text-5xl font-black uppercase tracking-tight text-ink md:text-7xl">
            {fullRange.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-ash">
            {fullRange.subtitle}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[1440px]">
          <div className="scrollbar-hide flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-12 md:grid md:grid-cols-4 md:pb-0">
            {fullRange.items.map((item) => (
              <div
                key={item.id}
                className="group relative w-[80vw] flex-none cursor-pointer snap-center md:w-auto"
              >
                <div
                  className="absolute inset-0 rounded-[2rem] transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100"
                  style={{ backgroundColor: item.hoverBg }}
                />

                <div className="relative z-10 flex flex-col items-center px-6 pb-24 pt-12 md:pb-32">
                  <div className="relative aspect-square w-full md:aspect-[3/4]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 80vw, 25vw"
                      className={`object-contain drop-shadow-xl transition-all duration-500 group-hover:drop-shadow-2xl ${item.scaleClass}`}
                    />
                  </div>

                  <div className="absolute bottom-8 left-0 right-0 px-6 text-center transition-all duration-500 md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    <h3 className="font-display text-3xl font-black text-ink">
                      {item.name}
                    </h3>
                    <div className="mt-4 flex justify-center gap-4 text-[10px] font-bold uppercase tracking-widest opacity-60">
                      <span>{item.pieces}</span>
                      <span>·</span>
                      <span>{item.shelfLife}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive "Which one is yours?" Selector */}
      <WhichOneIsYoursSection
        prompt={selector.prompt}
        enquireLabel={selector.enquireLabel}
        items={selector.items}
      />

      {/* 4. Cocoa Freshness Promise + Trade CTA */}
      <section className="relative bg-cream-deep px-6 py-24 text-center md:py-32">
        <div className="relative flex min-h-[40svh] flex-col items-center justify-center overflow-hidden bg-cocoa py-24 md:min-h-[70svh] md:py-32">
          <div className="relative z-10 max-w-3xl px-6 text-center">
            <SplitHeading
              text={shelfBanner.line1}
              as="h2"
              className="text-title block font-display font-black text-cream"
            />
            <SplitHeading
              text={shelfBanner.line2}
              as="p"
              delay={0.12}
              className="text-title mt-3 block font-display font-black text-dough md:mt-4"
            />
          </div>
        </div>

        <div className="mt-16 md:mt-24">
          <SplitHeading
            text={shelfBanner.ctaHeading}
            as="h2"
            className="text-display mb-10 font-display font-black text-ink"
          />
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href={shelfBanner.partnerHref}
              className="group inline-flex items-center gap-3 rounded-full bg-red-deep px-9 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-deep"
            >
              {shelfBanner.partnerLabel}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <WhatsAppButton
              variant="light"
              label={shelfBanner.whatsappLabel}
              prefillText={shelfBanner.whatsappText}
              className="!border !border-ink/10 !py-4 font-display text-sm font-bold hover:!border-red-deep/30 hover:!bg-white hover:!text-red-deep"
            />
          </div>
        </div>
      </section>
    </>
  );
}
