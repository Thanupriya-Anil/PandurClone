"use client";

import { useRef, useState } from "react";
import type { ProcessStepItem } from "@/data/content";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { gsap, ScrollTrigger, useGSAP, useReducedMotion } from "@/lib/gsap";

interface ProcessSectionProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  steps: readonly ProcessStepItem[];
}

export function ProcessSection({
  eyebrow,
  heading,
  subheading,
  steps,
}: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [activeCount, setActiveCount] = useState(0);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const bar = progressBarRef.current;
      const grid = gridRef.current;

      if (!section || !bar || !grid || reducedMotion) {
        return;
      }

      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: grid,
            start: "top 78%",
            end: "bottom 52%",
            scrub: true,
            onUpdate: (self) => {
              const reached = Math.min(
                steps.length,
                Math.max(1, Math.ceil(self.progress * steps.length))
              );
              setActiveCount(self.progress <= 0.02 ? 0 : reached);
            },
          },
        }
      );

      const cards = Array.from(grid.children);
      gsap.from(cards, {
        y: 36,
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

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.trigger === grid) {
            trigger.kill();
          }
        });
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion, steps.length] }
  );

  return (
    <section ref={sectionRef} className="bg-cream py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={heading} subtitle={subheading} />

        <div className="mt-12">
          <div
            aria-hidden="true"
            className="mb-6 hidden h-1.5 w-full overflow-hidden rounded-full bg-espresso/10 lg:block"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-caramel"
              style={{ transform: reducedMotion ? "scaleX(1)" : "scaleX(0)" }}
            />
          </div>

          <div ref={gridRef} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((item, index) => {
              const isLit = reducedMotion || index < activeCount;

              return (
                <article
                  key={item.step}
                  className={`flex h-full flex-col rounded-2xl border p-6 shadow-soft transition-colors duration-300 ${
                    isLit
                      ? "border-caramel/50 bg-coconut/35"
                      : "border-espresso/10 bg-cream"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3 font-display text-sm font-bold transition-colors duration-300 ${
                        isLit
                          ? "bg-caramel text-cream"
                          : "bg-espresso/10 text-espresso"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`h-px flex-1 transition-colors duration-300 ${
                        isLit ? "bg-caramel/50" : "bg-espresso/15"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-espresso">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-caramel">
                    {item.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-espresso/80">
                    {item.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
