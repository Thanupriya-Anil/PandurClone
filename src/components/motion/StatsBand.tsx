"use client";

import { useRef } from "react";
import type { StatItem } from "@/data/content";
import { CountUp } from "@/components/motion/CountUp";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

interface StatsBandProps {
  stats: readonly StatItem[];
}

function parseStat(raw: string): { numeric: number; suffix: string } {
  const match = raw.match(/^(\d+)(.*)$/);
  if (!match) {
    return { numeric: 0, suffix: raw };
  }
  return { numeric: Number(match[1]), suffix: match[2] ?? "" };
}

export function StatsBand({ stats }: StatsBandProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const tiltWrapRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;
      const tiltWrap = tiltWrapRef.current;
      if (!section || !tiltWrap || reducedMotion) {
        return;
      }

      const cards = Array.from(
        tiltWrap.querySelectorAll<HTMLElement>("[data-stat-card]")
      );

      gsap.fromTo(
        tiltWrap,
        { opacity: 0, y: 60, rotationX: 22 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        }
      );

      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24, scale: 0.88 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Key bakery statistics"
      className="relative border-y border-espresso/12 bg-cream py-20 md:py-28"
    >
      <div style={{ perspective: "1200px", overflowX: "clip" }}>
        <div ref={tiltWrapRef} style={{ transformStyle: "preserve-3d" }}>
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-14 px-6 md:grid-cols-4 md:gap-y-0">
            {stats.map((stat, idx) => {
              const parsed = parseStat(stat.value);
              const tiltClass =
                idx === 0
                  ? "animate-tilt-4"
                  : idx === 1
                    ? "animate-tilt-6"
                    : idx === 2
                      ? "animate-tilt-8"
                      : "animate-tilt-6";
              return (
                <div
                  key={stat.label}
                  data-stat-card
                  className={`relative flex flex-col items-center text-center ${
                    idx > 0 ? "md:border-l md:border-espresso/12" : ""
                  }`}
                >
                  <div className={tiltClass}>
                    <span className="flex items-baseline justify-center gap-2 font-display font-black text-espresso">
                      <span className="text-display tabular-nums">
                        <CountUp
                          target={parsed.numeric}
                          suffix={parsed.suffix}
                          duration={1.8}
                        />
                      </span>
                      {stat.unit ? (
                        <span className="font-display text-2xl font-black text-ash md:text-4xl">
                          {stat.unit}
                        </span>
                      ) : null}
                    </span>
                    <p className="text-eyebrow mt-4 text-ash">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
