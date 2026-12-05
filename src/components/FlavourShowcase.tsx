"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";

export function FlavourShowcase() {
  const { flavours, flavourShowcase, accessibility } = siteContent;
  const [activeIndex, setActiveIndex] = useState(0);

  const activeFlavour = flavours[activeIndex];

  function handlePrev() {
    setActiveIndex((prev) => (prev === 0 ? flavours.length - 1 : prev - 1));
  }

  function handleNext() {
    setActiveIndex((prev) => (prev === flavours.length - 1 ? 0 : prev + 1));
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    }
  }

  return (
    <section
      aria-labelledby="flavour-showcase-heading"
      className="py-20 transition-colors duration-500 ease-out sm:py-24"
      style={{ backgroundColor: activeFlavour.themeColor }}
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div id="flavour-showcase-heading">
            <SectionHeading
              eyebrow={flavourShowcase.eyebrow}
              title={flavourShowcase.heading}
              subtitle={flavourShowcase.subheading}
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={accessibility.previousFlavour}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-espresso/25 bg-cream/85 text-espresso transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={accessibility.nextFlavour}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-espresso/25 bg-cream/85 text-espresso transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label={accessibility.flavourSelectorLabel}
          onKeyDown={handleTabKeyDown}
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {flavours.map((flavour, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={flavour.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`flavour-panel-${flavour.id}`}
                id={`flavour-tab-${flavour.id}`}
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel ${
                  isSelected
                    ? "bg-espresso text-cream shadow-soft"
                    : "border border-espresso/20 bg-cream/70 text-espresso hover:bg-cream"
                }`}
              >
                {flavour.name}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`flavour-panel-${activeFlavour.id}`}
          aria-labelledby={`flavour-tab-${activeFlavour.id}`}
          className="mt-8 grid items-center gap-8 rounded-2xl border border-espresso/12 bg-cream/90 p-6 shadow-card transition-all duration-300 sm:p-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-6">
            <div
              data-cursor="View"
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl p-3 transition-colors duration-500"
              style={{ backgroundColor: activeFlavour.themeColor }}
            >
              <Image
                src={activeFlavour.image}
                alt={activeFlavour.imageAlt}
                width={800}
                height={600}
                loading="lazy"
                className="h-full w-full rounded-xl object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-espresso"
                style={{ backgroundColor: activeFlavour.themeColor }}
              >
                {activeFlavour.shelfLife}
              </span>
              <span className="rounded-full bg-espresso/6 px-3.5 py-1 text-xs font-semibold text-espresso/80">
                {activeFlavour.casePack}
              </span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-semibold text-espresso sm:text-4xl">
              {activeFlavour.name}
            </h3>
            <p className="mt-1 text-base font-semibold text-caramel">
              {activeFlavour.tagline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-espresso/80">
              {activeFlavour.description}
            </p>

            <p className="mt-4 rounded-xl bg-cream px-4 py-3 text-sm text-espresso/85 border border-espresso/10">
              {activeFlavour.tastingNotes}
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {activeFlavour.packSizes.map((pack) => (
                <li
                  key={pack}
                  className="flex items-center gap-2 text-sm font-medium text-espresso"
                >
                  <Check className="h-4 w-4 shrink-0 text-caramel" aria-hidden="true" />
                  <span>{pack}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={`/products#${activeFlavour.slug}`}>
                {flavourShowcase.exploreCta}
              </Button>
              <Button
                href={`/contact?flavour=${encodeURIComponent(activeFlavour.name)}#enquiry`}
                variant="outline"
              >
                {flavourShowcase.enquireCta}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
