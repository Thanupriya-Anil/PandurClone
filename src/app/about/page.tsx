import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/data/content";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { TechnicalManufacturingSection } from "@/components/about/TechnicalManufacturingSection";
import { StandForAccordionSection } from "@/components/about/StandForAccordionSection";
import { GrowingFootprintSection } from "@/components/about/GrowingFootprintSection";

export const metadata: Metadata = {
  title: siteContent.aboutPage.metadata.title,
  description: siteContent.aboutPage.metadata.description,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `${siteContent.aboutPage.metadata.title} | ${siteContent.brand.name}`,
    description: siteContent.aboutPage.metadata.description,
    url: "/about",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteContent.aboutPage.metadata.title} | ${siteContent.brand.name}`,
    description: siteContent.aboutPage.metadata.description,
  },
};

export default function AboutPage() {
  const { aboutPage } = siteContent;
  const { hero, origin, heritage, operations, process, standFor, framework, footprint, cta } =
    aboutPage;

  return (
    <>
      {/* 0. Hero Banner */}
      <section className="relative flex h-[90vh] min-h-[600px] items-center justify-center overflow-hidden bg-cream">
        <div className="pointer-events-none absolute inset-0 z-0">
          <picture>
            <source media="(max-width: 767px)" srcSet={hero.mobileImage} />
            <Image
              src={hero.desktopImage}
              alt={hero.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </picture>
          <div className="absolute inset-0 z-10 bg-espresso/60" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-12 text-center">
          <Reveal y={20}>
            <h1 className="block font-display text-4xl font-black uppercase leading-[1.05] tracking-tight text-cream drop-shadow-lg md:text-7xl md:leading-[0.95] lg:text-[6rem]">
              {hero.headlineLine1}
              <br />
              {hero.headlineLine2}
            </h1>
          </Reveal>
          <Reveal as="p" y={20} delay={0.12}>
            <span className="mt-8 block max-w-md text-lg font-bold uppercase tracking-widest text-cream/85 drop-shadow-md md:text-xl">
              {hero.subtitle}
            </span>
          </Reveal>
        </div>
      </section>

      {/* 1. Our Origin: Khorfakkan, UAE */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-cream-deep py-24 md:py-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-10 h-96 w-96 rounded-full bg-espresso/5 blur-3xl md:left-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-10 h-[30rem] w-[30rem] rounded-full bg-caramel/5 blur-3xl md:right-20"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-2 md:gap-24">
            <div>
              <Reveal as="p" y={12} className="mb-6 text-sm font-bold uppercase tracking-widest text-caramel">
                {origin.eyebrow}
              </Reveal>
              <Reveal y={18} delay={0.05}>
                <h2 className="font-display text-4xl font-black uppercase leading-[1.1] tracking-tight text-espresso md:text-6xl">
                  {origin.headingLine1}
                  <br />
                  {origin.headingLine2}
                </h2>
              </Reveal>
              <Reveal as="p" y={18} delay={0.12} className="mt-8 max-w-md text-lg leading-relaxed text-ash">
                {origin.body}
              </Reveal>
            </div>

            <Reveal y={24} className="relative flex h-[60vh] w-full flex-col justify-end md:h-[80vh]">
              <div className="absolute inset-0 h-full w-full overflow-hidden rounded-[2rem] shadow-2xl md:rounded-[4rem]">
                <Image
                  src={origin.image}
                  alt={origin.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/20 to-transparent" />
              </div>

              <div className="relative z-10 p-8 md:p-12">
                <h3 className="mb-[-2rem] ml-[-0.75rem] font-display text-5xl font-black uppercase leading-none tracking-tighter text-cream/25 drop-shadow-sm md:text-7xl">
                  {origin.watermark}
                </h3>
                <div className="mb-6 mt-12 h-px w-full max-w-xs bg-caramel" />
                <p className="text-sm font-bold uppercase tracking-widest text-cream">
                  {origin.companyTitle}
                </p>
                <p className="mt-1 text-xs text-cream/70">{origin.companySub}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Heritage Staggered Dark Cards (Craft, Experience, Knowledge, Precision) */}
      <section className="relative bg-espresso py-24 md:py-40">
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="mb-16 text-center md:mb-24">
            <Reveal as="p" y={12} className="mb-4 text-sm font-bold uppercase tracking-widest text-caramel">
              {heritage.eyebrow}
            </Reveal>
            <Reveal y={18} delay={0.08}>
              <h2 className="font-display text-3xl font-black uppercase tracking-tight text-cream md:text-5xl">
                {heritage.headingLine1}
                <br className="hidden md:block" /> {heritage.headingLine2}
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-12">
            {heritage.cards.map((card, idx) => (
              <Reveal
                key={card.number}
                y={24}
                delay={idx * 0.08}
                className={idx % 2 === 1 ? "md:mt-24" : ""}
              >
                <article className="group relative overflow-hidden rounded-3xl border border-cream/10 bg-cream/5 p-8 transition-all duration-700 hover:-translate-y-2 hover:border-caramel/40 hover:bg-cream/10 hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)] md:p-12 md:backdrop-blur-xs">
                  <div className="pointer-events-none absolute -bottom-10 -right-6 select-none font-display text-[10rem] font-black text-cream/5 transition-all duration-700 group-hover:-rotate-6 group-hover:scale-110 group-hover:text-cream/10">
                    {card.number}
                  </div>
                  <div className="mb-8 h-1 w-8 bg-cream/20 transition-all duration-700 group-hover:w-24 group-hover:bg-caramel" />
                  <h3 className="relative z-10 mb-2 font-display text-2xl font-black uppercase tracking-tight text-cream md:text-3xl">
                    {card.title}
                  </h3>
                  <p className="relative z-10 mb-6 text-xs font-bold uppercase tracking-widest text-caramel transition-colors duration-500 group-hover:text-cream">
                    {card.subtitle}
                  </p>
                  <p className="relative z-10 font-medium leading-relaxed text-cream/70">
                    {card.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Operations: The Company Behind the Product */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-cream py-24 md:py-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-10 h-96 w-96 rounded-full bg-espresso/5 blur-3xl md:left-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-10 h-[30rem] w-[30rem] rounded-full bg-caramel/5 blur-3xl md:right-20"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-2 md:gap-24">
            <div>
              <Reveal as="p" y={12} className="mb-6 text-sm font-bold uppercase tracking-widest text-caramel">
                {operations.eyebrow}
              </Reveal>
              <Reveal y={18} delay={0.05}>
                <h2 className="font-display text-4xl font-black uppercase leading-[1.1] tracking-tight text-espresso md:text-6xl">
                  {operations.headingLine1}
                  <br />
                  {operations.headingLine2}
                  <br />
                  {operations.headingLine3}
                </h2>
              </Reveal>

              <Reveal delay={0.1} className="mt-8 max-w-md space-y-4 text-lg leading-relaxed text-ash">
                {operations.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Reveal>

              <div className="mt-12 grid grid-cols-2 gap-6 border-t border-espresso/10 pt-12">
                {operations.stats.map((stat) => (
                  <div key={stat.title}>
                    <span className="block font-display text-3xl font-black text-espresso">
                      {stat.title}
                    </span>
                    <span className="mt-1 block text-xs uppercase tracking-widest text-ash">
                      {stat.subtitle}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <MagneticButton>
                  <WhatsAppButton
                    variant="espresso"
                    label={operations.whatsappLabel}
                    prefillText={operations.whatsappText}
                  />
                </MagneticButton>
              </div>
            </div>

            <Reveal y={24} className="relative flex h-[60vh] w-full flex-col justify-end md:h-[80vh]">
              <div className="absolute inset-0 h-full w-full overflow-hidden rounded-[2rem] shadow-2xl md:rounded-[4rem]">
                <Image
                  src={operations.image}
                  alt={operations.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-transparent" />
              </div>

              <div className="relative z-10 p-8 md:p-12">
                <h3 className="mb-[-2rem] ml-[-0.75rem] font-display text-5xl font-black uppercase leading-none tracking-tighter text-cream/80 drop-shadow-2xl md:text-7xl">
                  {operations.watermark}
                </h3>
                <div className="mb-6 mt-12 h-px w-full max-w-xs bg-caramel" />
                <p className="text-sm font-bold uppercase tracking-widest text-cream">
                  {operations.badgeTitle}
                </p>
                <p className="mt-1 text-xs text-cream/70">{operations.badgeSub}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Sticky Horizontal Technical Manufacturing Conveyor */}
      <TechnicalManufacturingSection
        eyebrow={process.eyebrow}
        heading={process.heading}
        subtitle={process.subtitle}
        stations={process.stations}
      />

      {/* 5. What We Stand For Accordion */}
      <StandForAccordionSection
        eyebrow={standFor.eyebrow}
        items={standFor.items}
      />

      {/* 6. Company Framework: 01 Mission / 02 Vision */}
      <section className="relative overflow-hidden bg-espresso py-24 md:py-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-12 top-12 z-20 hidden h-32 w-32 animate-[spin_20s_linear_infinite] items-center justify-center rounded-full border border-cream/20 bg-espresso opacity-85 md:right-24 md:top-24 md:flex"
        >
          <span className="w-24 text-center text-xs uppercase tracking-[0.3em] text-cream">
            {framework.badge}
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <Reveal y={20}>
            <div className="relative border border-cream/15 bg-espresso/50 md:backdrop-blur-xs">
              <div className="flex items-center justify-between border-b border-cream/15 p-6">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-cream/55">
                  {framework.eyebrow}
                </span>
                <span className="h-2 w-2 rounded-full bg-caramel" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {framework.cards.map((card, idx) => (
                  <div
                    key={card.number}
                    className={`group relative overflow-hidden p-8 md:p-16 lg:p-24 ${
                      idx === 0
                        ? "border-b border-cream/15 md:border-b-0 md:border-r"
                        : ""
                    }`}
                  >
                    <div
                      className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 ${
                        idx === 0 ? "bg-caramel/5" : "bg-cream/5"
                      }`}
                    />
                    <div className="pointer-events-none absolute -bottom-4 -right-4 select-none font-display text-[10rem] font-black leading-none tracking-tighter text-cream/5 transition-transform duration-1000 group-hover:scale-105">
                      {card.number}
                    </div>
                    <div className="relative z-10 mb-8 md:mb-16">
                      <span
                        className={`inline-block rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-widest ${
                          idx === 0
                            ? "border-caramel text-caramel"
                            : "border-cream/40 text-cream/80"
                        }`}
                      >
                        {card.pill}
                      </span>
                    </div>
                    <p className="relative z-10 font-display text-2xl font-black uppercase leading-[1.2] tracking-tight text-cream md:text-3xl lg:text-4xl">
                      {card.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Future Ambition: A Growing Footprint */}
      <GrowingFootprintSection
        eyebrow={footprint.eyebrow}
        heading={footprint.heading}
        nodes={footprint.nodes}
      />

      {/* 8. Build Something That Grows CTA */}
      <section className="relative flex items-center justify-center bg-cream py-32 text-center md:py-48">
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <Reveal y={20}>
            <h2 className="mb-8 font-display text-5xl font-black uppercase leading-[1.1] tracking-tight text-espresso md:text-7xl">
              {cta.headingLine1}
              <br />
              {cta.headingLine2}
            </h2>
          </Reveal>
          <Reveal as="p" delay={0.1} className="mx-auto mb-16 max-w-2xl text-lg leading-relaxed text-ash md:text-xl">
            {cta.body}
          </Reveal>
          <Reveal delay={0.18} className="flex flex-col items-center justify-center gap-6 sm:flex-row">
            <MagneticButton className="w-full sm:w-auto">
              <WhatsAppButton
                variant="espresso"
                label={cta.whatsappLabel}
                prefillText={cta.whatsappText}
                className="w-full justify-center !py-5 sm:w-auto"
              />
            </MagneticButton>
            <Link
              href={cta.contactHref}
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border-2 border-espresso px-10 py-5 text-sm font-extrabold uppercase tracking-[0.16em] text-espresso transition-colors hover:bg-espresso hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel sm:w-auto"
            >
              {cta.contactLabel}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
