import type { Metadata } from "next";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ProcessStep } from "@/components/ProcessStep";
import { FAQItem } from "@/components/FAQItem";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerReveal } from "@/components/motion/StaggerReveal";

export const metadata: Metadata = {
  title: siteContent.franchisesPage.metadata.title,
  description: siteContent.franchisesPage.metadata.description,
  alternates: {
    canonical: "/franchises",
  },
  openGraph: {
    title: `${siteContent.franchisesPage.metadata.title} | ${siteContent.brand.name}`,
    description: siteContent.franchisesPage.metadata.description,
    url: "/franchises",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteContent.franchisesPage.metadata.title} | ${siteContent.brand.name}`,
    description: siteContent.franchisesPage.metadata.description,
  },
};

export default function FranchisesPage() {
  const { franchisesPage } = siteContent;

  return (
    <>
      <section className="bg-peanut/45 py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <Reveal as="span" y={16} className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#9A3107]">
              {franchisesPage.eyebrow}
            </Reveal>
            <SplitHeading
              text={franchisesPage.heading}
              as="h1"
              immediate
              delay={0.08}
              className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-espresso sm:text-5xl lg:text-6xl"
            />
            <Reveal as="p" delay={0.18} className="mt-5 text-lg leading-relaxed text-espresso/85">
              {franchisesPage.subheading}
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow={franchisesPage.partnerTypesEyebrow}
            title={franchisesPage.partnerTypesHeading}
          />

          <StaggerReveal className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {franchisesPage.partnerTypes.map((partner) => (
              <article
                key={partner.id}
                className="flex flex-col justify-between rounded-2xl border border-espresso/12 bg-white/75 p-6 shadow-soft"
              >
                <div>
                  <h3 className="font-display text-2xl font-semibold text-espresso">
                    {partner.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-espresso/80 sm:text-base">
                    {partner.summary}
                  </p>
                </div>
                <p className="mt-5 inline-flex w-fit rounded-full bg-coconut px-3.5 py-1 text-xs font-semibold text-espresso">
                  {partner.formats}
                </p>
              </article>
            ))}
          </StaggerReveal>
        </Container>
      </section>

      <section className="bg-cardamom/35 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow={franchisesPage.benefitsEyebrow}
            title={franchisesPage.benefitsHeading}
          />

          <StaggerReveal className="mt-12 grid gap-6 sm:grid-cols-2">
            {franchisesPage.benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="rounded-2xl border border-espresso/12 bg-cream p-7 shadow-soft"
              >
                <h3 className="font-display text-2xl font-semibold text-espresso">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-espresso/80 sm:text-base">
                  {benefit.description}
                </p>
              </article>
            ))}
          </StaggerReveal>
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow={franchisesPage.onboardingEyebrow}
            title={franchisesPage.onboardingHeading}
          />

          <StaggerReveal className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {franchisesPage.onboardingSteps.map((step) => (
              <ProcessStep key={step.step} item={step} />
            ))}
          </StaggerReveal>
        </Container>
      </section>

      <section className="bg-coconut/45 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow={franchisesPage.faqEyebrow}
            title={franchisesPage.faqHeading}
          />

          <StaggerReveal className="mt-10 max-w-3xl space-y-4">
            {franchisesPage.faqs.map((faq) => (
              <FAQItem key={faq.question} faq={faq} />
            ))}
          </StaggerReveal>
        </Container>
      </section>

      <section id="enquiry" className="bg-cream py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={franchisesPage.enquiryEyebrow}
                title={franchisesPage.enquiryHeading}
                subtitle={franchisesPage.enquirySubheading}
              />
            </div>

            <Reveal className="lg:col-span-7">
              <EnquiryForm sourcePage="Franchises" />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
