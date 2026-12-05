import type { Metadata } from "next";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { StatCounter } from "@/components/StatCounter";
import { FlavourShowcase } from "@/components/FlavourShowcase";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { EnquiryForm } from "@/components/EnquiryForm";
import { HeroSection } from "@/components/motion/HeroSection";
import { IngredientJourneySection } from "@/components/motion/IngredientJourneySection";
import { YearsInOvenSection } from "@/components/motion/YearsInOvenSection";
import { ProcessSection } from "@/components/motion/ProcessSection";
import { ShelfLifeTimeline } from "@/components/motion/ShelfLifeTimeline";
import { MarketsSection } from "@/components/motion/MarketsSection";
import { FloatingCookies } from "@/components/motion/FloatingCookies";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { Marquee } from "@/components/motion/Marquee";

export const metadata: Metadata = {
  title: `${siteContent.brand.name} — ${siteContent.brand.tagline}`,
  description: siteContent.brand.shortDescription,
  openGraph: {
    title: `${siteContent.brand.name} — ${siteContent.brand.tagline}`,
    description: siteContent.brand.shortDescription,
  },
};

export default function HomePage() {
  const {
    hero,
    stats,
    ingredientStory,
    floatingCookies,
    heritageHighlight,
    process,
    shelfLife,
    markets,
    marquees,
    vision,
    enquiry,
  } = siteContent;

  return (
    <>
      {/* 1. Full-Screen Hero */}
      <HeroSection
        eyebrow={hero.eyebrow}
        headline={hero.headline}
        supportingLines={hero.supportingLines}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        image={hero.image}
        imageAlt={hero.imageAlt}
        badge={hero.badge}
      />

      {/* 2. Stats Row */}
      <section
        aria-label="Key bakery statistics"
        className="border-b border-espresso/10 bg-cream py-14 sm:py-16"
      >
        <Container>
          <StaggerReveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <StatCounter key={stat.label} stat={stat} />
            ))}
          </StaggerReveal>
        </Container>
      </section>

      {/* 3. Interactive Flavour Showcase with GSAP colour morph */}
      <FlavourShowcase />

      {/* 4. Pinned Ingredient Journey (5 blocks) */}
      <IngredientJourneySection
        eyebrow={ingredientStory.eyebrow}
        heading={ingredientStory.heading}
        subheading={ingredientStory.subheading}
        blocks={ingredientStory.blocks}
      />

      {/* 5. Years in the Oven (600px pin + scrubbed 0-45 counter + FloatingCookies) */}
      <YearsInOvenSection
        eyebrow={heritageHighlight.eyebrow}
        heading={heritageHighlight.heading}
        pinNumber={heritageHighlight.pinNumber}
        pinLabel={heritageHighlight.pinLabel}
        pinSupport={heritageHighlight.pinSupport}
        paragraphs={heritageHighlight.paragraphs}
        highlights={heritageHighlight.highlights}
        ctaLabel={heritageHighlight.ctaLabel}
        ctaHref={heritageHighlight.ctaHref}
        image={heritageHighlight.image}
        imageAlt={heritageHighlight.imageAlt}
        floatingImages={floatingCookies}
      />

      {/* 6. Five-Step Process */}
      <ProcessSection
        eyebrow={process.eyebrow}
        heading={process.heading}
        subheading={process.subheading}
        steps={process.steps}
      />

      {/* 7. Shelf-Life Timeline (SVG draw on scroll) */}
      <ShelfLifeTimeline
        eyebrow={shelfLife.eyebrow}
        heading={shelfLife.heading}
        subheading={shelfLife.subheading}
        milestones={shelfLife.milestones}
      />

      {/* 8. Markets (7 Region Cards with TiltCard + alternating-side stagger) */}
      <MarketsSection
        eyebrow={markets.eyebrow}
        heading={markets.heading}
        subheading={markets.subheading}
        items={markets.items}
      />

      {/* 9. Two CSS Text Marquee Strips */}
      <section
        aria-label="Brand highlights marquee"
        className="overflow-hidden border-y border-espresso/12 bg-butter/40 py-5"
      >
        <div className="space-y-3">
          <Marquee direction="left" speed={34} pauseOnHover>
            {marquees.top.map((phrase, idx) => (
              <span
                key={`top-${idx}`}
                className="mx-6 inline-flex items-center gap-6 font-display text-xl font-semibold text-espresso sm:text-2xl"
              >
                <span>{phrase}</span>
                <span className="h-2 w-2 rounded-full bg-caramel" aria-hidden="true" />
              </span>
            ))}
          </Marquee>

          <Marquee direction="right" speed={38} pauseOnHover>
            {marquees.bottom.map((phrase, idx) => (
              <span
                key={`bottom-${idx}`}
                className="mx-6 inline-flex items-center gap-6 text-sm font-bold uppercase tracking-[0.2em] text-caramel sm:text-base"
              >
                <span>{phrase}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-espresso/50" aria-hidden="true" />
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      {/* 10. Vision Section + FloatingCookies + WhatsApp */}
      <section className="relative overflow-hidden bg-cardamom/45 py-20 sm:py-24">
        <FloatingCookies images={floatingCookies} count={8} seed={2026} />

        <Container className="relative z-10">
          <Reveal>
            <div className="mx-auto max-w-4xl rounded-2xl border border-espresso/12 bg-cream/95 p-8 text-center shadow-card backdrop-blur-xs sm:p-14">
              <SectionHeading
                eyebrow={vision.eyebrow}
                title={vision.heading}
                subtitle={vision.description}
                align="center"
              />
              <p className="mt-6 text-sm font-medium text-espresso/75">
                {vision.helperText}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
                <WhatsAppButton />
                <Button href="/franchises" variant="outline">
                  {hero.secondaryCta.label}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 11. Enquiry Form Section */}
      <section id="enquiry" className="bg-cream py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={enquiry.homeEyebrow}
                title={enquiry.homeHeading}
                subtitle={enquiry.homeSubheading}
              />
            </div>

            <Reveal className="lg:col-span-7">
              <EnquiryForm sourcePage="Home" />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
