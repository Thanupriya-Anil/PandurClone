"use client";

import { useRef } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

interface FootprintNode {
  tag: string;
  title: string;
  description: string;
  leftClass: string;
  topClass: string;
}

interface GrowingFootprintSectionProps {
  eyebrow: string;
  heading: string;
  nodes: readonly FootprintNode[];
}

export function GrowingFootprintSection({
  eyebrow,
  heading,
  nodes,
}: GrowingFootprintSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const gccRegionRef = useRef<SVGGElement | null>(null);
  const uaeRegionRef = useRef<SVGGElement | null>(null);
  const outerHaloRef = useRef<SVGCircleElement | null>(null);
  const pinsRef = useRef<SVGGElement | null>(null);
  const labelsRef = useRef<HTMLDivElement | null>(null);

  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;
      const path = pathRef.current;
      if (!section || !path || reducedMotion) {
        return;
      }

      gsap.set(path, { strokeDasharray: "1 1", strokeDashoffset: 1 });

      const pinItems = pinsRef.current ? Array.from(pinsRef.current.children) : [];
      const labelItems = labelsRef.current
        ? Array.from(labelsRef.current.children)
        : [];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 88%",
          end: "top 35%",
          scrub: 0.25,
        },
      });

      if (uaeRegionRef.current) {
        tl.fromTo(
          uaeRegionRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.35 },
          0
        );
      }
      if (gccRegionRef.current) {
        tl.fromTo(
          gccRegionRef.current,
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 0.45 },
          0.1
        );
      }
      if (outerHaloRef.current) {
        tl.fromTo(
          outerHaloRef.current,
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 0.5 },
          0.15
        );
      }
      tl.to(path, { strokeDashoffset: 0, duration: 0.7, ease: "none" }, 0.15);

      if (pinItems.length > 0) {
        tl.fromTo(
          pinItems,
          { opacity: 0 },
          { opacity: 1, stagger: 0.15, duration: 0.25 },
          0.2
        );
      }
      if (labelItems.length > 0) {
        tl.fromTo(
          labelItems,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, stagger: 0.16, duration: 0.3 },
          0.25
        );
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-espresso py-16 md:py-24"
    >
      <div className="relative z-10 mx-auto mb-10 w-full max-w-6xl px-6 text-center">
        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-caramel">
          {eyebrow}
        </p>
        <h2 className="font-display text-3xl font-black uppercase tracking-tight text-cream md:text-5xl">
          {heading}
        </h2>
      </div>

      <div className="relative w-full px-6">
        <div className="relative mx-auto aspect-[16/9] min-h-[340px] w-full max-w-5xl">
          <svg
            viewBox="0 0 900 500"
            className="h-full w-full"
            role="img"
            aria-label="Pandur growth from the UAE toward GCC and international markets"
          >
            <defs>
              <linearGradient id="growthGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C5221F" />
                <stop offset="100%" stopColor="#FBF5EC" />
              </linearGradient>
            </defs>

            <g ref={uaeRegionRef}>
              <path
                d="M 280 270 Q 320 220 350 260 T 380 320 T 300 350 Z"
                fill="rgba(255,255,255,0.03)"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1"
              />
            </g>
            <g ref={gccRegionRef} style={{ transformOrigin: "50% 50%" }}>
              <path
                d="M 400 150 Q 550 100 600 200 T 550 400 T 350 450 T 200 300 Z"
                fill="rgba(255,255,255,0.01)"
                stroke="rgba(255,255,255,0.07)"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
            </g>
            <circle
              ref={outerHaloRef}
              cx="450"
              cy="250"
              r="240"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
            <path
              ref={pathRef}
              d="M 320 280 Q 400 200 480 220 T 700 150"
              fill="none"
              stroke="url(#growthGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              pathLength={1}
            />
            <g ref={pinsRef}>
              <circle cx="320" cy="280" r="6" fill="#C5221F" />
              <circle cx="480" cy="220" r="5" fill="#FBF5EC" opacity="0.85" />
              <circle cx="700" cy="150" r="5" fill="#FBF5EC" opacity="0.55" />
            </g>
          </svg>

          <div
            ref={labelsRef}
            className="pointer-events-none absolute inset-0"
          >
            {nodes.map((node, idx) => (
              <div
                key={node.tag}
                className={`absolute w-40 sm:w-52 ${node.leftClass} ${node.topClass}`}
              >
                <div
                  className={`mb-1 text-xs font-bold uppercase tracking-widest sm:text-sm ${
                    idx === 0
                      ? "text-caramel"
                      : idx === 1
                        ? "text-cream"
                        : "text-cream/70"
                  }`}
                >
                  {node.tag}
                </div>
                <div className="mb-1 font-display text-xs font-black text-cream sm:text-sm">
                  {node.title}
                </div>
                <p className="hidden text-[11px] leading-relaxed text-cream/70 sm:block">
                  {node.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
