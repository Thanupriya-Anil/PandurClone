"use client";

import { useRef } from "react";
import Image from "next/image";
import type { ShelfLifeMilestone } from "@/data/content";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

interface ShelfLifeTimelineProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  cookieMarkerImage: string;
  milestones: readonly ShelfLifeMilestone[];
}

export function ShelfLifeTimeline({
  eyebrow,
  heading,
  subheading,
  cookieMarkerImage,
  milestones,
}: ShelfLifeTimelineProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopRef = useRef<HTMLDivElement | null>(null);
  const desktopPathRef = useRef<SVGPathElement | null>(null);
  const desktopCookieRef = useRef<HTMLDivElement | null>(null);
  const mobileRef = useRef<HTMLDivElement | null>(null);
  const mobilePathRef = useRef<SVGPathElement | null>(null);
  const mobileCookieRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || reducedMotion) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const wrap = desktopRef.current;
        const path = desktopPathRef.current;
        const marker = desktopCookieRef.current;
        if (!wrap || !path || !marker) {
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
        const labels = Array.from(
          wrap.querySelectorAll<HTMLElement>("[data-timeline-label]")
        );

        gsap.set(dots, { scale: 0.7 });
        gsap.set(cards, { y: 18, opacity: 0.55 });
        gsap.set(labels, { opacity: 0.55 });

        const travelWidth = Math.max(0, wrap.clientWidth * 0.75);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: "top 78%",
            end: "bottom 58%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // Subtle background colour shift from fresh cream to aged golden-tan
        tl.fromTo(
          section,
          { backgroundColor: "#FBF5EC" },
          { backgroundColor: "#E8C9A0", duration: 1, ease: "none" },
          0
        )
          .to(
            path,
            {
              strokeDashoffset: 0,
              duration: 1,
              ease: "none",
            },
            0
          )
          .fromTo(
            marker,
            { x: 0, rotation: 0 },
            { x: travelWidth, rotation: 270, duration: 1, ease: "none" },
            0
          );

        milestones.forEach((_, idx) => {
          const triggerAt = idx * 0.28;
          const dot = dots[idx];
          const card = cards[idx];
          const label = labels[idx];
          if (dot) {
            tl.to(dot, { scale: 1.15, duration: 0.14, ease: "back.out(1.7)" }, triggerAt);
          }
          if (label) {
            tl.to(label, { opacity: 1, duration: 0.14 }, triggerAt);
          }
          if (card) {
            tl.to(
              card,
              { y: 0, opacity: 1, duration: 0.2, ease: "power2.out" },
              triggerAt + 0.02
            );
          }
        });
      });

      mm.add("(max-width: 767px)", () => {
        const wrap = mobileRef.current;
        const path = mobilePathRef.current;
        const marker = mobileCookieRef.current;
        if (!wrap || !path || !marker) {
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

        gsap.set(dots, { scale: 0.7 });
        gsap.set(cards, { y: 16, opacity: 0.55 });

        const travelHeight = Math.max(0, wrap.clientHeight - 64);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: "top 80%",
            end: "bottom 72%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          section,
          { backgroundColor: "#FBF5EC" },
          { backgroundColor: "#E8C9A0", duration: 1, ease: "none" },
          0
        )
          .to(path, { strokeDashoffset: 0, duration: 1, ease: "none" }, 0)
          .fromTo(
            marker,
            { y: 0, rotation: 0 },
            { y: travelHeight, rotation: 180, duration: 1, ease: "none" },
            0
          );

        milestones.forEach((_, idx) => {
          const triggerAt = idx * 0.26;
          if (dots[idx]) {
            tl.to(dots[idx], { scale: 1.1, duration: 0.14 }, triggerAt);
          }
          if (cards[idx]) {
            tl.to(cards[idx], { y: 0, opacity: 1, duration: 0.2 }, triggerAt + 0.02);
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
      className="overflow-hidden bg-cream py-20 text-espresso sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={heading}
          subtitle={subheading}
        />

        {/* Desktop horizontal timeline + travelling cookie marker */}
        <div ref={desktopRef} className="relative mt-14 hidden md:block">
          <div className="relative h-10">
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 24"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-0 right-0 top-2 h-6 w-full"
            >
              <path
                d="M 125 12 L 875 12"
                fill="none"
                stroke="rgba(43, 27, 18, 0.16)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                ref={desktopPathRef}
                d="M 125 12 L 875 12"
                fill="none"
                stroke="#C5221F"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <div
              ref={desktopCookieRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-[12.5%] top-0 z-20 h-10 w-10 -translate-x-1/2 rounded-full border-2 border-caramel bg-cream p-0.5 shadow-soft"
            >
              <Image
                src={cookieMarkerImage}
                alt=""
                width={40}
                height={40}
                className="h-full w-full rounded-full object-contain"
              />
            </div>
          </div>

          <div className="-mt-7 grid grid-cols-4 gap-6">
            {milestones.map((milestone) => (
              <div key={milestone.stage} className="flex flex-col items-center">
                <div
                  data-timeline-dot
                  aria-hidden="true"
                  className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full bg-caramel ring-4 ring-cream"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cream" />
                </div>

                <article
                  data-timeline-card
                  className="mt-7 flex h-full w-full flex-col justify-between rounded-2xl border border-espresso/12 bg-cream/92 p-6 shadow-soft"
                >
                  <div>
                    <span
                      data-timeline-label
                      className="inline-block rounded-full bg-espresso px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-golden"
                    >
                      {milestone.stage}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-espresso">
                      {milestone.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-espresso/80">
                      {milestone.description}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-espresso/10 pt-3 text-xs font-semibold uppercase tracking-wider text-[#9A3107]">
                    {milestone.metric}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile vertical timeline + cookie marker */}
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
              stroke="rgba(43, 27, 18, 0.16)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              ref={mobilePathRef}
              d="M 8 0 L 8 400"
              fill="none"
              stroke="#C5221F"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <div
            ref={mobileCookieRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-5 z-20 h-8 w-8 rounded-full border-2 border-caramel bg-cream p-0.5 shadow-soft"
          >
            <Image
              src={cookieMarkerImage}
              alt=""
              width={32}
              height={32}
              className="h-full w-full rounded-full object-contain"
            />
          </div>

          <div className="space-y-6">
            {milestones.map((milestone) => (
              <div key={milestone.stage} className="relative pl-12">
                <div
                  data-mobile-dot
                  aria-hidden="true"
                  className="absolute left-1.5 top-5 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-caramel ring-4 ring-cream"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cream" />
                </div>

                <article
                  data-mobile-card
                  className="flex flex-col justify-between rounded-2xl border border-espresso/12 bg-cream/92 p-5 shadow-soft"
                >
                  <div>
                    <span className="inline-block rounded-full bg-espresso px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-golden">
                      {milestone.stage}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-semibold text-espresso">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-espresso/80">
                      {milestone.description}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-espresso/10 pt-3 text-xs font-semibold uppercase tracking-wider text-[#9A3107]">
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
