import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerReveal } from "@/components/motion/StaggerReveal";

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

  return <EnquiryForm sourcePage="Contact" initialMessage={initialMessage} />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ flavour?: string }>;
}) {
  const { contactPage, contact } = siteContent;

  return (
    <>
      <section className="bg-coconut/50 py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <Reveal as="span" y={16} className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#9A3107]">
              {contactPage.eyebrow}
            </Reveal>
            <SplitHeading
              text={contactPage.heading}
              as="h1"
              immediate
              delay={0.08}
              className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-espresso sm:text-5xl lg:text-6xl"
            />
            <Reveal as="p" delay={0.18} className="mt-5 text-lg leading-relaxed text-espresso/85">
              {contactPage.subheading}
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="enquiry" className="bg-cream py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <StaggerReveal className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-espresso/12 bg-white/80 p-6 shadow-soft sm:p-7">
                <h2 className="font-display text-2xl font-semibold text-espresso">
                  {contactPage.detailsHeading}
                </h2>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-caramel" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-espresso">{contactPage.phoneLabel}</dt>
                      <dd className="mt-0.5 text-espresso/80">
                        <a
                          href={contact.phoneHref}
                          className="rounded hover:text-caramel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                        >
                          {contact.phone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-caramel" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-espresso">{contactPage.emailLabel}</dt>
                      <dd className="mt-0.5 text-espresso/80">
                        <a
                          href={`mailto:${contact.tradeEmail}`}
                          className="rounded break-all hover:text-caramel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                        >
                          {contact.tradeEmail}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-caramel" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-espresso">{contactPage.addressLabel}</dt>
                      <dd className="mt-0.5 text-espresso/80">
                        {contact.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-caramel" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-espresso">{contactPage.hoursLabel}</dt>
                      <dd className="mt-0.5 text-espresso/80">{contact.hours}</dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 border-t border-espresso/10 pt-5">
                  <WhatsAppButton className="w-full" />
                </div>
              </div>

              <div className="rounded-2xl border border-espresso/12 bg-white/80 p-6 shadow-soft sm:p-7">
                <h2 className="font-display text-xl font-semibold text-espresso">
                  {contactPage.socialsHeading}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {contact.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-espresso/10 bg-cream px-4 py-2.5 text-espresso transition-colors hover:bg-coconut focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                      >
                        <span className="font-semibold">{social.label}</span>
                        <span className="text-espresso/75">{social.handle}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerReveal>

            <div className="space-y-8 lg:col-span-7">
              <Reveal>
                <SplitHeading
                  text={contactPage.formHeading}
                  as="h2"
                  className="font-display text-3xl font-semibold text-espresso"
                />
                <p className="mt-2 text-base text-espresso/80">
                  {contactPage.formSubheading}
                </p>
                <div className="mt-6">
                  <Suspense fallback={<EnquiryForm sourcePage="Contact" />}>
                    <PrefilledEnquiryForm searchParams={searchParams} />
                  </Suspense>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="overflow-hidden rounded-2xl border border-espresso/12 bg-white/80 p-5 shadow-soft">
                <h2 className="font-display text-xl font-semibold text-espresso">
                  {contactPage.mapHeading}
                </h2>
                <p className="mt-1 text-sm text-espresso/75">{contactPage.mapCaption}</p>
                <div className="mt-4 overflow-hidden rounded-xl border border-espresso/10">
                  <Image
                    src={contact.mapImage}
                    alt={contact.mapImageAlt}
                    width={800}
                    height={450}
                    loading="lazy"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
