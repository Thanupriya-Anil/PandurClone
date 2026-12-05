"use client";

import { useRef } from "react";
import type { MarketRegion } from "@/data/content";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { MarketCard } from "@/components/MarketCard";
import { TiltCard } from "@/components/motion/TiltCard";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

interface MarketsSectionProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  items: readonly MarketRegion[];
}

export function MarketsSection({
  eyebrow,
  heading,
  subheading,
  items,
}: MarketsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const grid = gridRef.current;
      if (!grid || reducedMotion) {
        return;
      }

      const cards = Array.from(grid.children);
      if (cards.length === 0) {
        return;
      }

      gsap.from(cards, {
        x: (index: number) => (index % 2 === 0 ? -36 : 36),
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: grid,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion, items.length] }
  );

  return (
    <section ref={sectionRef} className="overflow-hidden bg-cream py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={heading} subtitle={subheading} />

        <div
          ref={gridRef}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {items.map((market) => (
            <TiltCard key={market.id} maxTilt={5} className="h-full">
              <MarketCard market={market} />
            </TiltCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
