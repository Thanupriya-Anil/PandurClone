import type { Metadata } from "next";
import { siteContent } from "@/data/content";
import { FranchisesJourneySection } from "@/components/franchises/FranchisesJourneySection";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { EnquiryForm } from "@/components/EnquiryForm";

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
      <FranchisesJourneySection
        heading={franchisesPage.heading}
        subheading={franchisesPage.subheading}
        channels={franchisesPage.channels}
        whyHeading={franchisesPage.whyHeading}
        whyPillars={franchisesPage.whyPillars}
        fitHeading={franchisesPage.fitHeading}
        fitSteps={franchisesPage.fitSteps}
        constellationLabels={franchisesPage.constellationLabels}
        ringsHeading={franchisesPage.ringsHeading}
        processLabels={franchisesPage.processLabels}
        finaleHeading={franchisesPage.finaleHeading}
        finaleSubtitle={franchisesPage.finaleSubtitle}
        finalePrimaryLabel={franchisesPage.finalePrimaryLabel}
        finaleSecondaryLabel={franchisesPage.finaleSecondaryLabel}
      />

      <section
        id="enquire"
        className="relative z-20 overflow-hidden bg-cream py-24 md:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="doodle-pattern doodle-drift absolute -inset-[6%]"
            style={{ opacity: 0.09 }}
          />
        </div>

        <div className="relative mx-auto max-w-5xl px-6">
          <div className="text-center">
            <SplitHeading
              text={franchisesPage.enquiryHeading}
              as="h2"
              className="text-display font-display font-black text-ink"
            />
            <div className="mt-8 flex justify-center gap-4">
              <WhatsAppButton
                variant="espresso"
                label={franchisesPage.whatsappCtaLabel}
                prefillText={franchisesPage.whatsappCtaText}
                className="!py-3.5 font-display text-sm font-bold"
              />
            </div>
          </div>

          <div className="relative mt-16 rounded-[2.5rem] bg-cream/55 p-4 sm:p-8 md:p-10">
            <EnquiryForm
              sourcePage="Franchises"
              variant="seamless"
              showInterestSelect
            />
          </div>

          <div className="relative mx-auto mt-10 max-w-2xl text-center text-sm text-ash">
            <p>{franchisesPage.termsFootnote}</p>
          </div>
        </div>
      </section>
    </>
  );
}
