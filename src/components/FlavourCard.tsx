import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteContent, type Flavour } from "@/data/content";
import { Button } from "@/components/Button";

interface FlavourCardProps {
  flavour: Flavour;
}

export function FlavourCard({ flavour }: FlavourCardProps) {
  const { productsPage } = siteContent;

  return (
    <article
      id={flavour.slug}
      data-cursor="View"
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-espresso/12 bg-cream shadow-soft transition-shadow duration-200 hover:shadow-card"
    >
      <div
        className="relative aspect-[4/3] w-full overflow-hidden p-4"
        style={{ backgroundColor: flavour.themeColor }}
      >
        <Image
          src={flavour.image}
          alt={flavour.imageAlt}
          width={800}
          height={600}
          loading="lazy"
          className="h-full w-full rounded-xl object-contain"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-espresso"
              style={{ backgroundColor: flavour.themeColor }}
            >
              {flavour.shelfLife}
            </span>
            <span className="text-xs font-medium text-espresso/70">
              {flavour.casePack}
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-semibold text-espresso sm:text-3xl">
            {flavour.name}
          </h3>
          <p className="mt-1 text-sm font-semibold text-[#9A3107]">{flavour.subtitle}</p>
          <p className="mt-3 text-sm leading-relaxed text-espresso/80 sm:text-base">
            {flavour.description}
          </p>

          <div className="mt-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-espresso/70">
              {productsPage.ingredientsHeading}
            </h4>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {flavour.ingredients.map((ingredient) => (
                <li
                  key={ingredient}
                  className="rounded-lg border border-espresso/10 bg-cream px-2.5 py-1 text-xs text-espresso/85"
                >
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-espresso/70">
              {productsPage.packSizesHeading}
            </h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {flavour.packSizes.map((pack) => (
                <span
                  key={pack}
                  className="rounded-full bg-espresso/6 px-3 py-1 text-xs font-semibold text-espresso"
                >
                  {pack}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-espresso/10 pt-5">
          <p className="text-xs text-espresso/70">{flavour.allergens}</p>
          <Button
            href={`/contact?flavour=${encodeURIComponent(flavour.name)}#enquiry`}
            size="sm"
            className="shrink-0"
          >
            <span>{productsPage.enquireButton}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </article>
  );
}
