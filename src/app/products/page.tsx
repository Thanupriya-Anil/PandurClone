import type { Metadata } from "next";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { FlavourCard } from "@/components/FlavourCard";
import { Button } from "@/components/Button";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { TiltCard } from "@/components/motion/TiltCard";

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

export default function ProductsPage() {
  const { productsPage, flavours, brand } = siteContent;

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
      <section className="bg-butter/40 py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <Reveal as="span" y={16} className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#9A3107]">
              {productsPage.eyebrow}
            </Reveal>
            <SplitHeading
              text={productsPage.heading}
              as="h1"
              immediate
              delay={0.08}
              className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-espresso sm:text-5xl lg:text-6xl"
            />
            <Reveal as="p" delay={0.18} className="mt-5 text-lg leading-relaxed text-espresso/85">
              {productsPage.subheading}
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <Container>
          <StaggerReveal className="grid gap-8 md:grid-cols-2">
            {flavours.map((flavour) => (
              <TiltCard key={flavour.id} maxTilt={6} className="h-full">
                <FlavourCard flavour={flavour} />
              </TiltCard>
            ))}
          </StaggerReveal>
        </Container>
      </section>

      <section className="bg-coconut/45 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow={productsPage.comparison.eyebrow}
            title={productsPage.comparison.heading}
          />

          <Reveal className="mt-10 overflow-x-auto rounded-2xl border border-espresso/12 bg-cream shadow-soft">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-espresso/15 bg-espresso text-cream">
                  {productsPage.comparison.columns.map((column) => (
                    <th
                      key={column}
                      scope="col"
                      className="px-5 py-4 font-display text-sm font-semibold tracking-wide"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-espresso/10">
                {flavours.map((flavour) => (
                  <tr key={flavour.id} className="hover:bg-coconut/35">
                    <th
                      scope="row"
                      className="px-5 py-4 font-display text-base font-semibold text-espresso"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="h-3.5 w-3.5 rounded-full border border-espresso/20"
                          style={{ backgroundColor: flavour.themeColor }}
                        />
                        {flavour.name}
                      </span>
                    </th>
                    <td className="px-5 py-4 text-espresso/85">{flavour.subtitle}</td>
                    <td className="px-5 py-4 font-semibold text-caramel">
                      {flavour.shelfLife}
                    </td>
                    <td className="px-5 py-4 text-espresso/85">{flavour.casePack}</td>
                    <td className="px-5 py-4 text-espresso/85">{flavour.moq}</td>
                    <td className="px-5 py-4 text-espresso/80">{flavour.pairingNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-espresso/12 bg-espresso p-8 text-cream shadow-card sm:flex-row sm:items-center sm:p-10">
              <div className="max-w-xl">
                <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                  {productsPage.bottomCta.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/85 sm:text-base">
                  {productsPage.bottomCta.description}
                </p>
              </div>
              <Button href={productsPage.bottomCta.href} variant="secondary" size="lg">
                {productsPage.bottomCta.buttonLabel}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
