import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { StatCounter } from "@/components/StatCounter";
import { FlavourShowcase } from "@/components/FlavourShowcase";
import { MarketCard } from "@/components/MarketCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { EnquiryForm } from "@/components/EnquiryForm";
import { HeroSection } from "@/components/motion/HeroSection";
import { ProcessSection } from "@/components/motion/ProcessSection";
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
      <section aria-label="Key bakery statistics" className="border-b border-espresso/10 bg-cream py-14 sm:py-16">
        <Container>
          <StaggerReveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <StatCounter key={stat.label} stat={stat} />
            ))}
          </StaggerReveal>
        </Container>
      </section>

      {/* 3. Interactive Flavour Showcase */}
      <FlavourShowcase />

      {/* 4. Ingredient Story (5 blocks: 4 flavours + tea pairing) */}
      <section className="bg-cream py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow={ingredientStory.eyebrow}
            title={ingredientStory.heading}
            subtitle={ingredientStory.subheading}
          />

          <StaggerReveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ingredientStory.blocks.map((block) => (
              <article
                key={block.id}
                className="flex flex-col justify-between rounded-2xl border border-espresso/10 bg-white/70 p-6 shadow-soft"
              >
                <div>
                  <span
                    className="inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-espresso"
                    style={{ backgroundColor: block.accentColor }}
                  >
                    {block.tag}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-espresso">
                    {block.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-espresso/80">
                    {block.description}
                  </p>
                </div>
              </article>
            ))}
          </StaggerReveal>
        </Container>
      </section>

      {/* 5. Years in the Oven Highlight */}
      <section className="bg-coconut/45 py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-espresso/10 bg-espresso shadow-card">
                <Image
                  src={heritageHighlight.image}
                  alt={heritageHighlight.imageAlt}
                  width={900}
                  height={650}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={heritageHighlight.eyebrow}
                title={heritageHighlight.heading}
              />

              <Reveal delay={0.1} className="mt-5 space-y-4 text-base leading-relaxed text-espresso/85">
                {heritageHighlight.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Reveal>

              <StaggerReveal className="mt-6 space-y-2.5">
                {heritageHighlight.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-medium text-espresso sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-caramel"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </StaggerReveal>

              <Reveal delay={0.2} className="mt-8">
                <Button href={heritageHighlight.ctaHref} variant="outline">
                  {heritageHighlight.ctaLabel}
                </Button>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Five-Step Process */}
      <ProcessSection
        eyebrow={process.eyebrow}
        heading={process.heading}
        subheading={process.subheading}
        steps={process.steps}
      />

      {/* 7. Shelf-Life Timeline */}
      <section className="bg-espresso py-20 text-cream sm:py-24">
        <Container>
          <SectionHeading
            eyebrow={shelfLife.eyebrow}
            title={shelfLife.heading}
            subtitle={shelfLife.subheading}
            tone="light"
          />

          <StaggerReveal className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {shelfLife.milestones.map((milestone) => (
              <article
                key={milestone.stage}
                className="flex flex-col justify-between rounded-2xl border border-cream/15 bg-cream/6 p-6"
              >
                <div>
                  <span className="inline-block rounded-full bg-golden px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-espresso">
                    {milestone.stage}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-cream">
                    {milestone.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-cream/80">
                    {milestone.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-cream/15 pt-3 text-xs font-semibold uppercase tracking-wider text-golden">
                  {milestone.metric}
                </p>
              </article>
            ))}
          </StaggerReveal>
        </Container>
      </section>

      {/* 8. Markets (7 Region Cards) */}
      <section className="bg-cream py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow={markets.eyebrow}
            title={markets.heading}
            subtitle={markets.subheading}
          />

          <StaggerReveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {markets.items.map((market) => (
              <MarketCard key={market.id} market={market} />
            ))}
          </StaggerReveal>
        </Container>
      </section>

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

      {/* 10. Vision Section + WhatsApp */}
      <section className="bg-cardamom/45 py-20 sm:py-24">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl rounded-2xl border border-espresso/12 bg-cream p-8 text-center shadow-card sm:p-14">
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
