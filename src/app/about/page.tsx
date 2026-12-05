import type { Metadata } from "next";
import Image from "next/image";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: siteContent.aboutPage.metadata.title,
  description: siteContent.aboutPage.metadata.description,
  openGraph: {
    title: `${siteContent.aboutPage.metadata.title} | ${siteContent.brand.name}`,
    description: siteContent.aboutPage.metadata.description,
  },
};

export default function AboutPage() {
  const { aboutPage } = siteContent;

  return (
    <>
      <section className="bg-coconut/50 py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-caramel">
              {aboutPage.eyebrow}
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-espresso sm:text-5xl lg:text-6xl">
              {aboutPage.heading}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-espresso/85">
              {aboutPage.intro}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-espresso/12 bg-espresso shadow-card">
                <Image
                  src={aboutPage.storyImage}
                  alt={aboutPage.storyImageAlt}
                  width={900}
                  height={650}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold text-espresso sm:text-4xl">
                {aboutPage.storyHeading}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-espresso/85">
                {aboutPage.storyParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-peanut/35 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow={aboutPage.valuesEyebrow}
            title={aboutPage.valuesHeading}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {aboutPage.values.map((value) => (
              <article
                key={value.title}
                className="rounded-2xl border border-espresso/12 bg-cream p-7 shadow-soft"
              >
                <h3 className="font-display text-2xl font-semibold text-espresso">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-espresso/80 sm:text-base">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow={aboutPage.timelineEyebrow}
            title={aboutPage.timelineHeading}
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPage.milestones.map((milestone) => (
              <article
                key={milestone.year}
                className="rounded-2xl border border-espresso/12 bg-coconut/45 p-6 shadow-soft"
              >
                <p className="font-display text-3xl font-bold text-caramel">
                  {milestone.year}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-espresso">
                  {milestone.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-espresso/80">
                  {milestone.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cardamom/35 py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-10 rounded-2xl border border-espresso/12 bg-cream p-6 shadow-card sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={aboutPage.teamEyebrow}
                title={aboutPage.teamHeading}
                subtitle={aboutPage.teamDescription}
              />
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/franchises">{siteContent.hero.secondaryCta.label}</Button>
                <Button href="/contact" variant="outline">
                  {siteContent.header.ctaLabel}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-espresso/10">
                <Image
                  src={aboutPage.teamImage}
                  alt={aboutPage.teamImageAlt}
                  width={800}
                  height={500}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
