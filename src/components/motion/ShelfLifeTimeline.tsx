"use client";

import { useRef } from "react";
import type { ShelfLifeMilestone } from "@/data/content";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

interface ShelfLifeTimelineProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  milestones: readonly ShelfLifeMilestone[];
}

export function ShelfLifeTimeline({
  eyebrow,
  heading,
  subheading,
  milestones,
}: ShelfLifeTimelineProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopRef = useRef<HTMLDivElement | null>(null);
  const desktopPathRef = useRef<SVGPathElement | null>(null);
  const mobileRef = useRef<HTMLDivElement | null>(null);
  const mobilePathRef = useRef<SVGPathElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const wrap = desktopRef.current;
        const path = desktopPathRef.current;
        if (!wrap || !path) {
          return;
        }

        const totalLength = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: totalLength,
          strokeDashoffset: totalLength,
        });

        const dots = Array.from(
          wrap.querySelectorAll<HTMLElement>("[data-timeline-dot]")
        );
        const cards = Array.from(
          wrap.querySelectorAll<HTMLElement>("[data-timeline-card]")
        );

        gsap.set(dots, { scale: 0 });
        gsap.set(cards, { y: 24, opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: "top 78%",
            end: "bottom 62%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          path,
          {
            strokeDashoffset: 0,
            duration: 1,
            ease: "none",
          },
          0
        );

        milestones.forEach((_, idx) => {
          const triggerAt = idx * 0.28;
          const dot = dots[idx];
          const card = cards[idx];
          if (dot) {
            tl.to(
              dot,
              {
                scale: 1,
                duration: 0.16,
                ease: "back.out(1.7)",
              },
              triggerAt
            );
          }
          if (card) {
            tl.to(
              card,
              {
                y: 0,
                opacity: 1,
                duration: 0.22,
                ease: "power2.out",
              },
              triggerAt + 0.03
            );
          }
        });
      });

      mm.add("(max-width: 767px)", () => {
        const wrap = mobileRef.current;
        const path = mobilePathRef.current;
        if (!wrap || !path) {
          return;
        }

        const totalLength = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: totalLength,
          strokeDashoffset: totalLength,
        });

        const dots = Array.from(
          wrap.querySelectorAll<HTMLElement>("[data-mobile-dot]")
        );
        const cards = Array.from(
          wrap.querySelectorAll<HTMLElement>("[data-mobile-card]")
        );

        gsap.set(dots, { scale: 0 });
        gsap.set(cards, { y: 20, opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: "top 80%",
            end: "bottom 72%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          path,
          {
            strokeDashoffset: 0,
            duration: 1,
            ease: "none",
          },
          0
        );

        milestones.forEach((_, idx) => {
          const triggerAt = idx * 0.26;
          const dot = dots[idx];
          const card = cards[idx];
          if (dot) {
            tl.to(
              dot,
              {
                scale: 1,
                duration: 0.16,
                ease: "back.out(1.7)",
              },
              triggerAt
            );
          }
          if (card) {
            tl.to(
              card,
              {
                y: 0,
                opacity: 1,
                duration: 0.2,
                ease: "power2.out",
              },
              triggerAt + 0.03
            );
          }
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion, milestones.length] }
  );

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-espresso py-20 text-cream sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={heading}
          subtitle={subheading}
          tone="light"
        />

        {/* Desktop horizontal SVG line + milestones */}
        <div ref={desktopRef} className="relative mt-14 hidden md:block">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 24"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-0 right-0 top-0 h-6 w-full"
          >
            <path
              d="M 125 12 L 875 12"
              fill="none"
              stroke="rgba(251, 245, 236, 0.18)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              ref={desktopPathRef}
              d="M 125 12 L 875 12"
              fill="none"
              stroke="#E9B44C"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <div className="grid grid-cols-4 gap-6">
            {milestones.map((milestone) => (
              <div key={milestone.stage} className="flex flex-col items-center">
                <div
                  data-timeline-dot
                  aria-hidden="true"
                  className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-golden ring-4 ring-espresso"
                >
                  <span className="h-2 w-2 rounded-full bg-espresso" />
                </div>

                <article
                  data-timeline-card
                  className="mt-6 flex h-full w-full flex-col justify-between rounded-2xl border border-cream/15 bg-cream/6 p-6"
                >
                  <div>
                    <span className="inline-block rounded-full bg-golden px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-espresso">
                      {milestone.stage}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-cream">
                      {milestone.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-cream/80">
                      {milestone.description}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-cream/15 pt-3 text-xs font-semibold uppercase tracking-wider text-golden">
                    {milestone.metric}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile vertical SVG line + stacked milestones */}
        <div ref={mobileRef} className="relative mt-10 md:hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 400"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-6 left-2 top-6 h-[calc(100%-3rem)] w-4"
          >
            <path
              d="M 8 0 L 8 400"
              fill="none"
              stroke="rgba(251, 245, 236, 0.18)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              ref={mobilePathRef}
              d="M 8 0 L 8 400"
              fill="none"
              stroke="#E9B44C"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <div className="space-y-6">
            {milestones.map((milestone) => (
              <div key={milestone.stage} className="relative pl-10">
                <div
                  data-mobile-dot
                  aria-hidden="true"
                  className="absolute left-1.5 top-5 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-golden ring-4 ring-espresso"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-espresso" />
                </div>

                <article
                  data-mobile-card
                  className="flex flex-col justify-between rounded-2xl border border-cream/15 bg-cream/6 p-5"
                >
                  <div>
                    <span className="inline-block rounded-full bg-golden px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-espresso">
                      {milestone.stage}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-semibold text-cream">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream/80">
                      {milestone.description}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-cream/15 pt-3 text-xs font-semibold uppercase tracking-wider text-golden">
                    {milestone.metric}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
