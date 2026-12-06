import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { HeroSection } from "@/components/motion/HeroSection";
import { StatsBand } from "@/components/motion/StatsBand";
import { Reveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/motion/Marquee";
import { MagneticButton } from "@/components/motion/MagneticButton";

const FlavourShowcase = dynamic(() =>
  import("@/components/FlavourShowcase").then((mod) => mod.FlavourShowcase)
);
const IngredientJourneySection = dynamic(() =>
  import("@/components/motion/IngredientJourneySection").then(
    (mod) => mod.IngredientJourneySection
  )
);
const ConsistencyJourneySection = dynamic(() =>
  import("@/components/motion/ConsistencyJourneySection").then(
    (mod) => mod.ConsistencyJourneySection
  )
);
const MarketsSection = dynamic(() =>
  import("@/components/motion/MarketsSection").then((mod) => mod.MarketsSection)
);
const VisionSection = dynamic(() =>
  import("@/components/motion/VisionSection").then((mod) => mod.VisionSection)
);
const EnquiryForm = dynamic(() =>
  import("@/components/EnquiryForm").then((mod) => mod.EnquiryForm)
);

export const metadata: Metadata = {
  title: `${siteContent.brand.name} — ${siteContent.brand.tagline}`,
  description: siteContent.brand.shortDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteContent.brand.name} — ${siteContent.brand.tagline}`,
    description: siteContent.brand.shortDescription,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteContent.brand.name} — ${siteContent.brand.tagline}`,
    description: siteContent.brand.shortDescription,
  },
};

export default function HomePage() {
  const {
    hero,
    stats,
    ingredientStory,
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
      {/* Hero Section */}
      <HeroSection
        eyebrow={hero.eyebrow}
        headline={hero.headline}
        supportingLines={hero.supportingLines}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        image={hero.image}
        mobileImage={hero.mobileImage}
        imageAlt={hero.imageAlt}
        video={hero.video}
        mobileVideo={hero.mobileVideo}
        poster={hero.poster}
        mobilePoster={hero.mobilePoster}
        scrollCueLabel={hero.scrollCueLabel}
      />

      {/* 4-Counter Stats Band */}
      <StatsBand stats={stats} />

      {/* Flavour Showcase (sticky, smooth scrub) */}
      <FlavourShowcase />

      {/* Cookie & Ingredient Journey (sticky, smooth scrub, dashed SVG curve + tea finale) */}
      <IngredientJourneySection
        eyebrow={ingredientStory.eyebrow}
        heading={ingredientStory.heading}
        subheading={ingredientStory.subheading}
        backgroundImage={ingredientStory.backgroundImage}
        backgroundImageAlt={ingredientStory.backgroundImageAlt}
        finaleTopRightHeading={ingredientStory.finaleTopRightHeading}
        finaleImage={ingredientStory.finaleImage}
        finaleImageAlt={ingredientStory.finaleImageAlt}
        cornerCutouts={ingredientStory.cornerCutouts}
        blocks={ingredientStory.blocks}
      />

      {/* Consistency Journey: 45 Years -> Cookie Ring + Process -> Built for the Shelf */}
      <ConsistencyJourneySection
        rejectPrefix={heritageHighlight.rejectPrefix}
        rejectNumbers={heritageHighlight.rejectNumbers}
        pinNumber={heritageHighlight.pinNumber}
        yearsLabel={heritageHighlight.pinLabel}
        yearsHeading={heritageHighlight.heading}
        yearsSupport={heritageHighlight.pinSupport}
        ringHeading={process.ringHeading}
        ringSupport={process.ringSupport}
        clusterMarkets={process.clusterMarkets}
        bottomCardText={process.bottomCardText}
        cloneCount={process.cloneCount}
        cookieImage={vision.cookieImage}
        steps={process.steps}
        shelfTitle={shelfLife.heading}
        shelfSubtitle={shelfLife.subheading}
        milestones={shelfLife.milestones}
      />

      {/* Seven Emirates Markets Route */}
      <MarketsSection
        eyebrow={markets.eyebrow}
        heading={markets.heading}
        subheading={markets.subheading}
        badgeText={markets.finaleHeading}
        finaleEyebrow={markets.finaleSummaryEyebrow}
        finaleTitle={markets.finaleSummaryTitle}
        finaleBody={markets.finaleSummaryBody}
        finaleChips={markets.finaleChips}
        items={markets.items}
      />

      {/* Tilted Crimson Marquee Band */}
      <section
        aria-label="Brand highlights marquee"
        className="relative overflow-hidden bg-caramel py-12 text-white md:py-16"
        style={{ perspective: "1000px" }}
      >
        <div
          className="space-y-4"
          style={{
            transformStyle: "preserve-3d",
            transform: "scale(1.06) rotateX(18deg) skewY(-2.5deg)",
          }}
        >
          <Marquee direction="left" speed={40} pauseOnHover>
            {marquees.top.map((phrase, idx) => (
              <span
                key={`top-${idx}`}
                className="mx-4 shrink-0 whitespace-pre font-display text-band font-black uppercase text-white"
              >
                {phrase}
              </span>
            ))}
          </Marquee>

          <Marquee direction="right" speed={60} pauseOnHover>
            {marquees.bottom.map((phrase, idx) => (
              <span
                key={`bottom-${idx}`}
                className="text-eyebrow mx-4 shrink-0 whitespace-pre text-white"
              >
                {phrase}
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      {/* Dark Vision Showcase: Next: Across the GCC. */}
      <VisionSection
        eyebrow={vision.eyebrow}
        heading={vision.heading}
        description={vision.description}
        cookieImage={vision.cookieImage}
      />

      {/* Partner / Enquiry Section (#partner) */}
      <section id="partner" className="relative overflow-hidden bg-cream py-24 md:py-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="doodle-pattern doodle-drift absolute -inset-[6%] opacity-[0.09]" />
        </div>

        <Container className="relative z-10 max-w-5xl">
          <div className="text-center">
            <SplitHeading
              text={enquiry.homeHeading}
              as="h2"
              className="text-display font-display font-black text-espresso"
            />
            <Reveal as="p" delay={0.12} className="text-lead mx-auto mt-6 max-w-2xl text-ash">
              {enquiry.homeSubheading}
            </Reveal>

            <Reveal delay={0.18} className="mt-8 flex justify-center">
              <MagneticButton>
                <WhatsAppButton
                  variant="espresso"
                  label={enquiry.talkToUsLabel}
                />
              </MagneticButton>
            </Reveal>
          </div>

          <Reveal delay={0.22} className="mx-auto mt-12 max-w-2xl">
            <EnquiryForm sourcePage="Home" variant="seamless" />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
