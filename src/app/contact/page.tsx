import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { siteContent } from "@/data/content";
import { BittenCookieDoodle } from "@/components/BittenCookieDoodle";
import { SpotlightCard } from "@/components/SpotlightCard";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: siteContent.contactPage.metadata.title,
  description: siteContent.contactPage.metadata.description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `${siteContent.contactPage.metadata.title} | ${siteContent.brand.name}`,
    description: siteContent.contactPage.metadata.description,
    url: "/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteContent.contactPage.metadata.title} | ${siteContent.brand.name}`,
    description: siteContent.contactPage.metadata.description,
  },
};

async function PrefilledEnquiryForm({
  searchParams,
}: {
  searchParams: Promise<{ flavour?: string }>;
}) {
  const params = await searchParams;
  const flavour = params.flavour?.trim();
  const initialMessage = flavour
    ? `Hi ${siteContent.brand.name} team, we would like wholesale details and samples for ${flavour}.`
    : "";

  return (
    <EnquiryForm
      sourcePage="Contact"
      variant="seamless"
      initialMessage={initialMessage}
      submitLabel={siteContent.contactPage.formSubmitLabel}
    />
  );
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ flavour?: string }>;
}) {
  const { contactPage, contact, brand } = siteContent;

  return (
    <>
      {/* 0. Cream Hero with Cookie Doodles */}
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
            text={contactPage.heading}
            as="h1"
            immediate
            className="text-display font-display font-black text-ink"
          />
          <Reveal as="p" y={18} delay={0.18} className="text-lead mx-auto mt-6 max-w-2xl text-ash">
            {contactPage.subheading}
          </Reveal>
        </div>
      </section>

      {/* 1. Frosted Cards & Enquiry Grid */}
      <section id="enquiry" className="relative overflow-hidden bg-cream px-6 pb-24 md:pb-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="doodle-pattern doodle-drift absolute -inset-[6%]"
            style={{ opacity: 0.09 }}
          />
        </div>

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          {/* Left Column: Headquarters + Direct Message + We work with */}
          <div className="flex flex-col gap-6">
            <Reveal y={20}>
              <SpotlightCard
                rx={24}
                className="flex h-full flex-col rounded-3xl border border-ink/10 bg-white/90 p-8 md:bg-white/60 md:p-10 md:backdrop-blur-md"
              >
                <h2 className="text-eyebrow mb-6 text-red-deep">
                  {contactPage.detailsHeading}
                </h2>
                <address className="flex-1 not-italic">
                  <p className="font-display text-2xl font-black text-ink md:text-3xl">
                    {brand.companyName}
                  </p>
                  <p className="text-lead mt-4 leading-relaxed text-ash">
                    Khorfakkan, Sharjah
                    <br />
                    United Arab Emirates
                  </p>
                </address>

                <div className="mt-8 space-y-4 border-t border-ink/10 pt-8">
                  <div className="group/link flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-red-deep transition-transform group-hover/link:scale-110">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <a
                      href={`mailto:${contact.tradeEmail}`}
                      className="truncate font-medium text-ink transition-colors hover:text-red-deep"
                    >
                      {contact.tradeEmail}
                    </a>
                  </div>

                  <div className="group/link flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-red-deep transition-transform group-hover/link:scale-110">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <a
                      href={contact.phoneHref}
                      className="font-medium text-ink transition-colors hover:text-red-deep"
                    >
                      {contact.phone}
                    </a>
                  </div>

                  <div className="group/link flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-red-deep transition-transform group-hover/link:scale-110">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <a
                      href={contactPage.secondaryPhoneHref}
                      className="font-medium text-ink transition-colors hover:text-red-deep"
                    >
                      {contactPage.secondaryPhone}
                    </a>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-start gap-4 border-t border-ink/10 pt-8">
                  <a
                    href={contactPage.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-red-deep transition-all hover:scale-110 hover:bg-red-deep hover:text-white"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>
                  <a
                    href={contactPage.facebookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-red-deep transition-all hover:scale-110 hover:bg-red-deep hover:text-white"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal y={20} delay={0.08}>
              <SpotlightCard
                rx={24}
                className="flex h-full flex-col rounded-3xl border border-ink/10 bg-white/90 p-8 md:bg-white/60 md:p-10 md:backdrop-blur-md"
              >
                <h3 className="text-eyebrow mb-4 text-red-deep">
                  {contactPage.directMessageHeading}
                </h3>
                <p className="mb-8 text-sm leading-relaxed text-ash">
                  {contactPage.directMessageBody}
                </p>
                <WhatsAppButton
                  variant="espresso"
                  label={contactPage.directMessageButton}
                  prefillText={contactPage.directMessageText}
                  className="w-full !py-3.5 font-display text-sm font-bold"
                />
              </SpotlightCard>
            </Reveal>

            <Reveal y={20} delay={0.14}>
              <div className="rounded-3xl border border-ink/5 bg-ink/5 p-8 text-center shadow-inner">
                <h3 className="text-eyebrow mb-3 text-ash">
                  {contactPage.workWithHeading}
                </h3>
                <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-[11px] font-bold uppercase tracking-widest text-ink md:text-sm">
                  {contactPage.workWithList.map((label, idx) => (
                    <span key={label}>
                      {label}
                      {idx < contactPage.workWithList.length - 1 ? (
                        <span className="mx-2 opacity-50">·</span>
                      ) : null}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Send us a message form card */}
          <div className="relative">
            <Reveal y={24}>
              <SpotlightCard
                rx={24}
                className="flex h-full flex-col justify-center rounded-3xl border border-ink/10 bg-white/90 p-8 md:bg-white/60 md:p-12 md:backdrop-blur-md"
              >
                <div className="mb-10">
                  <SplitHeading
                    text={contactPage.formHeading}
                    as="h2"
                    className="font-display text-3xl font-black text-ink md:text-5xl"
                  />
                  <p className="mt-4 font-medium text-ash">
                    {contactPage.formSubheading}
                  </p>
                </div>

                <Suspense fallback={null}>
                  <PrefilledEnquiryForm searchParams={searchParams} />
                </Suspense>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
