"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import type { ProcessStepItem, ShelfLifeMilestone } from "@/data/content";
import { Container } from "@/components/Container";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { gsap, ScrollTrigger, useGSAP, useReducedMotion } from "@/lib/gsap";
import { setCookiePose } from "@/lib/cookieTravellerStore";

interface ConsistencyJourneySectionProps {
  rejectPrefix: string;
  rejectNumbers: readonly string[];
  pinNumber: number;
  yearsLabel: string;
  yearsHeading: string;
  yearsSupport: string;
  ringHeading: string;
  ringSupport: string;
  clusterMarkets: readonly string[];
  bottomCardText: string;
  cloneCount: number;
  cookieImage: string;
  steps: readonly ProcessStepItem[];
  shelfTitle: string;
  shelfSubtitle: string;
  milestones: readonly ShelfLifeMilestone[];
}

// Wide 10-cookie stadium ring coordinates matching pandurworld.com (#consistency-journey)
const OVAL_RING_POSITIONS = [
  { x: 90, y: -150 },
  { x: 260, y: -150 },
  { x: 350, y: 0 },
  { x: 260, y: 150 },
  { x: 90, y: 150 },
  { x: -90, y: -150 },
  { x: -260, y: -150 },
  { x: -350, y: 0 },
  { x: -260, y: 150 },
  { x: -90, y: 150 },
] as const;

// 7 Emirates radial halo positions lifted slightly cleanly above bottom consistentCard
const EMIRATE_HALO_POSITIONS = [
  { x: 0, y: -120, labelX: 0, labelY: -48 },
  { x: 96, y: -74, labelX: 52, labelY: -8 },
  { x: 120, y: 22, labelX: 56, labelY: 12 },
  { x: 52, y: 88, labelX: 46, labelY: 36 },
  { x: -52, y: 88, labelX: -52, labelY: 36 },
  { x: -120, y: 22, labelX: -58, labelY: 12 },
  { x: -96, y: -74, labelX: -52, labelY: -8 },
] as const;

export function ConsistencyJourneySection({
  rejectPrefix,
  rejectNumbers,
  pinNumber,
  yearsHeading,
  yearsSupport,
  ringHeading,
  ringSupport,
  clusterMarkets,
  cookieImage,
  steps,
  shelfTitle,
  shelfSubtitle,
  milestones,
}: ConsistencyJourneySectionProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const centerCookieRef = useRef<HTMLDivElement | null>(null);

  const beat1Ref = useRef<HTMLDivElement | null>(null);
  const rejectWrapRef = useRef<HTMLDivElement | null>(null);
  const big45Ref = useRef<HTMLDivElement | null>(null);
  const yearsCardRef = useRef<HTMLDivElement | null>(null);

  const beat2ARef = useRef<HTMLDivElement | null>(null);
  const ovalLineRef = useRef<HTMLDivElement | null>(null);
  const clonesWrapRef = useRef<HTMLDivElement | null>(null);
  const ringCardRef = useRef<HTMLDivElement | null>(null);

  const beat2BRef = useRef<HTMLDivElement | null>(null);
  const processNodesWrapRef = useRef<HTMLDivElement | null>(null);
  const emirateClonesWrapRef = useRef<HTMLDivElement | null>(null);
  const consistentCardRef = useRef<HTMLDivElement | null>(null);

  const beat3Ref = useRef<HTMLDivElement | null>(null);
  const dialCircleRef = useRef<SVGCircleElement | null>(null);
  const shelfCardRef = useRef<HTMLDivElement | null>(null);

  const reducedMotion = useReducedMotion();
  const [filledSteps, setFilledSteps] = useState(0);
  const [activeMilestone, setActiveMilestone] = useState(0);

  const ringCoords = useMemo(
    () => OVAL_RING_POSITIONS.slice(0, Math.max(1, OVAL_RING_POSITIONS.length)),
    []
  );

  useGSAP(
    () => {
      const track = trackRef.current;
      const sticky = stickyRef.current;
      const centerCookie = centerCookieRef.current;

      const beat1 = beat1Ref.current;
      const rejectWrap = rejectWrapRef.current;
      const big45 = big45Ref.current;
      const yearsCard = yearsCardRef.current;

      const beat2A = beat2ARef.current;
      const ovalLine = ovalLineRef.current;
      const clonesWrap = clonesWrapRef.current;
      const ringCard = ringCardRef.current;

      const beat2B = beat2BRef.current;
      const processNodesWrap = processNodesWrapRef.current;
      const emirateClonesWrap = emirateClonesWrapRef.current;
      const consistentCard = consistentCardRef.current;

      const beat3 = beat3Ref.current;
      const dialCircle = dialCircleRef.current;
      const shelfCard = shelfCardRef.current;

      if (
        !track ||
        !sticky ||
        !centerCookie ||
        !beat1 ||
        !rejectWrap ||
        !big45 ||
        !yearsCard ||
        !beat2A ||
        !ovalLine ||
        !clonesWrap ||
        !ringCard ||
        !beat2B ||
        !processNodesWrap ||
        !emirateClonesWrap ||
        !consistentCard ||
        !beat3 ||
        !dialCircle ||
        !shelfCard ||
        reducedMotion
      ) {
        return;
      }

      const mm = gsap.matchMedia();

      const setupConsistency = (isMobile: boolean) => {
        setCookiePose({ opacity: 0 });

        const rejectItems = Array.from(
          rejectWrap.querySelectorAll<HTMLElement>("[data-reject-item]")
        );
        const clones = Array.from(
          clonesWrap.querySelectorAll<HTMLElement>("[data-oval-clone]")
        );
        const processNodes = Array.from(
          processNodesWrap.querySelectorAll<HTMLElement>("[data-process-node]")
        );
        const emirateNodes = Array.from(
          emirateClonesWrap.querySelectorAll<HTMLElement>("[data-emirate-node]")
        );
        const emirateBadges = Array.from(
          emirateClonesWrap.querySelectorAll<HTMLElement>("[data-emirate-badge]")
        );

        const dialCircumference = 1005.3;
        gsap.set(dialCircle, {
          strokeDasharray: dialCircumference,
          strokeDashoffset: dialCircumference,
        });

        gsap.set(sticky, { backgroundColor: "#FBF5EC" });
        gsap.set(centerCookie, { scale: 1, rotation: 0, opacity: 1 });

        gsap.set(beat1, { opacity: 1 });
        gsap.set(rejectItems, { opacity: 0, scale: 0.35 });
        gsap.set(big45, { opacity: 0, scale: 0.72 });
        gsap.set(yearsCard, { opacity: 0, y: 20 });

        gsap.set(beat2A, { opacity: 0 });
        gsap.set(ovalLine, { opacity: 0 });
        gsap.set(clones, { x: 0, y: 0, scale: 0.45, opacity: 0 });
        gsap.set(ringCard, { opacity: 0, y: 20 });

        gsap.set(beat2B, { opacity: 0 });
        gsap.set(processNodes, { opacity: 0, scale: 0.85 });
        gsap.set(emirateNodes, { x: 0, y: 0, scale: 0.5, opacity: 0 });
        gsap.set(emirateBadges, { opacity: 0, scale: 0.85 });
        gsap.set(consistentCard, { opacity: 0, y: 20 });

        gsap.set(beat3, { opacity: 0 });
        gsap.set(shelfCard, { opacity: 0, y: 20 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            invalidateOnRefresh: true,
            onEnter: () => setCookiePose({ opacity: 0 }),
            onUpdate: (self) => {
              const p = self.progress;

              const cookieScale =
                p < 0.28 ? 1.0 : p < 0.5 ? 1.02 : p < 0.78 ? 1.08 : 0.96;
              gsap.set(centerCookie, {
                scale: cookieScale,
                rotation: p * 180,
              });

              if (p < 0.52) {
                setFilledSteps(0);
              } else {
                const stepP = Math.min(1, (p - 0.52) / 0.19);
                setFilledSteps(
                  Math.min(steps.length, Math.max(1, Math.ceil(stepP * steps.length)))
                );
              }

              if (p < 0.81) {
                setActiveMilestone(0);
              } else {
                const shelfP = Math.min(1, (p - 0.81) / 0.16);
                setActiveMilestone(
                  Math.min(milestones.length - 1, Math.floor(shelfP * milestones.length))
                );
              }
            },
          },
        });

        rejectItems.forEach((item, idx) => {
          const at = 0.02 + idx * 0.055;
          tl.to(item, { opacity: 1, scale: 1, duration: 0.032, ease: "power2.out" }, at).to(
            item,
            { opacity: 0, scale: 1.15, duration: 0.025, ease: "power2.in" },
            at + 0.034
          );
        });

        tl.to(big45, { opacity: 1, scale: 1, duration: 0.06, ease: "power3.out" }, 0.185)
          .to(yearsCard, { opacity: 1, y: 0, duration: 0.05, ease: "power2.out" }, 0.165)
          .to(beat1, { opacity: 0, duration: 0.035, ease: "power1.in" }, 0.275);

        tl.set(beat2A, { opacity: 1 }, 0.305)
          .to(ovalLine, { opacity: 1, duration: 0.03 }, 0.31);

        const xFactor = isMobile ? 0.42 : 1;
        const yFactor = isMobile ? 0.56 : 1;

        clones.forEach((clone, idx) => {
          const coord = ringCoords[idx];
          tl.to(
            clone,
            {
              x: Math.round(coord.x * xFactor),
              y: Math.round(coord.y * yFactor),
              scale: isMobile ? 0.62 : 1,
              opacity: 1,
              duration: 0.08,
              ease: "power3.out",
            },
            0.31
          );
        });

        tl.to(ringCard, { opacity: 1, y: 0, duration: 0.045 }, 0.34)
          .to(ringCard, { opacity: 0, y: -12, duration: 0.035 }, 0.455)
          .to(ovalLine, { opacity: 0, duration: 0.03 }, 0.46);

        clones.forEach((clone, idx) => {
          const petalAngle = (idx / clones.length) * Math.PI * 2;
          const petalRadius = isMobile ? 34 : 46;
          tl.to(
            clone,
            {
              x: Math.round(Math.cos(petalAngle) * petalRadius),
              y: Math.round(Math.sin(petalAngle) * petalRadius),
              scale: isMobile ? 0.54 : 0.72,
              opacity: idx < 7 ? 0.92 : 0,
              duration: 0.05,
              ease: "power2.inOut",
            },
            0.465
          );
        });
        tl.set(beat2A, { opacity: 0 }, 0.52);

        tl.set(beat2B, { opacity: 1 }, 0.515)
          .to(
            processNodes,
            { opacity: 1, scale: 1, duration: 0.025, ease: "power2.out" },
            0.515
          );

        const haloScale = isMobile ? 0.72 : 1;
        emirateNodes.forEach((node, idx) => {
          const pos = EMIRATE_HALO_POSITIONS[idx] ?? { x: 0, y: 0, labelX: 0, labelY: 0 };
          tl.fromTo(
            node,
            { x: Math.cos((idx / 7) * Math.PI * 2) * 42, y: Math.sin((idx / 7) * Math.PI * 2) * 42, scale: 0.72, opacity: 0.85 },
            {
              x: Math.round(pos.x * haloScale),
              y: Math.round(pos.y * haloScale),
              scale: 1,
              opacity: 1,
              duration: 0.07,
              ease: "power3.out",
            },
            0.535
          );
        });

        tl.to(
          emirateBadges,
          { opacity: 1, scale: 1, duration: 0.035, ease: "power2.out" },
          0.555
        )
          .to(consistentCard, { opacity: 1, y: 0, duration: 0.04, ease: "power2.out" }, 0.565)
          .to(beat2B, { opacity: 0, duration: 0.04, ease: "power1.in" }, 0.745);

        tl.to(sticky, { backgroundColor: "#3A2318", duration: 0.06, ease: "power2.inOut" }, 0.79)
          .to(beat3, { opacity: 1, duration: 0.05, ease: "power2.out" }, 0.805)
          .to(
            dialCircle,
            { strokeDashoffset: dialCircumference * 0.5, duration: 0.16, ease: "none" },
            0.81
          )
          .to(shelfCard, { opacity: 1, y: 0, duration: 0.05, ease: "power3.out" }, 0.835);

        return () => {
          ScrollTrigger.getAll().forEach((st) => {
            if (st.trigger === track) st.kill();
          });
        };
      };

      mm.add("(min-width: 1024px)", () => setupConsistency(false));
      mm.add("(max-width: 1023px)", () => setupConsistency(true));

      return () => {
        mm.revert();
      };
    },
    { scope: trackRef, dependencies: [reducedMotion, ringCoords, steps.length, milestones.length] }
  );

  return (
    <>
      {/* Desktop Sticky Consistency Journey matching pandurworld.com #consistency-journey */}
      {!reducedMotion ? (
        <section
          id="consistency-journey"
          ref={trackRef}
          aria-label="Pandur Production and Consistency Journey"
          className="consistency-track relative block h-[1500vh] bg-cream"
        >
          <div
            ref={stickyRef}
            className="sticky top-0 isolate flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-cream"
          >
            {/* Central Hero Cookie (local to #consistency-journey) */}
            <div
              ref={centerCookieRef}
              className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center"
            >
              <Image
                src={cookieImage}
                alt="Pandur Cookie"
                width={280}
                height={280}
                loading="eager"
                className="h-32 w-32 object-contain drop-shadow-2xl md:h-48 md:w-48"
              />
            </div>

            {/* BEAT 1: Not 10 / 20 / 30 -> Giant 45 + "45 Years in the Oven." */}
            <div ref={beat1Ref} className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-[120vw] max-h-[800px] w-[120vw] max-w-[800px] rounded-full bg-[radial-gradient(circle_at_center,rgba(197,34,31,0.1)_0%,rgba(122,71,24,0.05)_40%,transparent_70%)] blur-2xl" />
              </div>

              <div ref={rejectWrapRef} className="absolute inset-0 overflow-hidden">
                {rejectNumbers.map((num) => (
                  <div
                    key={num}
                    data-reject-item
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="whitespace-nowrap font-display text-[36vw] font-black leading-none text-cocoa/20">
                      <span className="mr-6 align-baseline text-[18vw]">{rejectPrefix}</span>
                      {num}
                    </span>
                  </div>
                ))}
              </div>

              <div
                ref={big45Ref}
                className="absolute inset-0 flex items-center justify-center overflow-hidden"
              >
                <span className="whitespace-nowrap font-display text-[40vw] font-black leading-none text-cocoa/20">
                  {pinNumber}
                </span>
              </div>

              <div
                ref={yearsCardRef}
                className="absolute inset-x-0 bottom-24 z-50 flex flex-col items-center justify-center px-6 text-center"
              >
                <div className="rounded-3xl border border-white/50 bg-cream/85 px-10 py-6 shadow-[0_8px_32px_rgba(58,35,24,0.1)] md:bg-cream/45 md:backdrop-blur-md">
                  <h2 className="font-display text-3xl font-black uppercase tracking-tight text-cocoa md:text-5xl">
                    {yearsHeading}
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm font-medium text-ash md:text-base">
                    {yearsSupport}
                  </p>
                </div>
              </div>
            </div>

            {/* BEAT 2A: Every Batch Runs The Same Way + 10 Large Oval-Ring Cookies */}
            <div
              ref={beat2ARef}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div
                ref={ovalLineRef}
                className="absolute left-0 right-0 top-1/2 h-0.5 border-t border-dashed border-espresso/20"
              />

              <div
                ref={clonesWrapRef}
                aria-hidden="true"
                className="relative flex translate-y-12 items-center justify-center md:translate-y-0"
              >
                {ringCoords.map((_, idx) => (
                  <div
                    key={`oval-${idx}`}
                    data-oval-clone
                    className="absolute flex h-32 w-32 items-center justify-center md:h-44 md:w-44"
                  >
                    <Image
                      src={cookieImage}
                      alt=""
                      width={180}
                      height={180}
                      loading="eager"
                      className="h-full w-full shrink-0 object-contain drop-shadow-xl"
                    />
                  </div>
                ))}
              </div>

              <div
                ref={ringCardRef}
                className="absolute inset-x-0 top-16 z-50 flex flex-col items-center justify-center px-4 text-center md:top-24 md:px-6"
              >
                <div className="max-w-xl rounded-3xl border border-white/50 bg-cream/75 px-6 py-4 shadow-[0_8px_32px_rgba(58,35,24,0.1)] md:bg-cream/40 md:px-10 md:py-6 md:backdrop-blur-md">
                  <h2 className="mx-auto max-w-lg font-display text-2xl font-black uppercase leading-[1.08] tracking-tight text-cocoa md:text-5xl">
                    {ringHeading}
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-[10px] font-bold uppercase tracking-widest text-ash md:mt-3 md:text-sm">
                    {ringSupport}
                  </p>
                </div>
              </div>
            </div>

            {/* BEAT 2B: MIX->PACK Process Nodes + 7 Emirates Halo + "Consistent, Every Batch." */}
            <div
              ref={beat2BRef}
              className="quality-stage pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              {/* Horizontal 5 Process Nodes: MIX, BAKE, COOL, CHECK, PACK */}
              <div
                ref={processNodesWrapRef}
                className="absolute left-0 right-0 top-1/2 z-0 flex -translate-y-1/2 flex-row items-center justify-between px-4 md:px-20 xl:px-28"
              >
                {steps.map((item, idx) => {
                  const isFilled = idx < filledSteps;
                  return (
                    <div
                      key={item.step}
                      data-process-node
                      className="relative flex flex-col items-center"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-espresso/12 bg-cream shadow-xs md:h-12 md:w-12">
                        <div
                          className={`flex h-6 w-6 items-center justify-center rounded-full bg-caramel text-cream transition-all duration-300 md:h-8 md:w-8 ${
                            isFilled ? "scale-100 opacity-100" : "scale-50 opacity-0"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5 md:h-4 md:w-4" aria-hidden="true" />
                        </div>
                      </div>
                      <span className="mt-2.5 text-[9px] font-black uppercase tracking-widest text-ash md:mt-3 md:text-[10px]">
                        {item.title}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* 7 Emirates Halo Cookies + Floating Market Pills */}
              <div
                ref={emirateClonesWrapRef}
                className="relative z-20 flex -translate-y-10 items-center justify-center [--l-scale:0.42] md:-translate-y-8 md:[--l-scale:1]"
              >
                {clusterMarkets.map((market, idx) => {
                  const pos = EMIRATE_HALO_POSITIONS[idx] ?? {
                    x: 0,
                    y: 0,
                    labelX: 0,
                    labelY: 0,
                  };
                  return (
                    <div
                      key={market}
                      data-emirate-node
                      className="absolute flex h-14 w-14 items-center justify-center md:h-20 md:w-20"
                    >
                      <Image
                        src={cookieImage}
                        alt=""
                        width={160}
                        height={160}
                        loading="eager"
                        className="relative z-10 h-full w-full shrink-0 object-contain drop-shadow-lg"
                      />
                      <div
                        data-emirate-badge
                        className="pointer-events-none absolute z-20 flex items-center justify-center"
                      >
                        <span
                          className="w-max shrink-0 whitespace-nowrap rounded-full border border-espresso/10 bg-cream/92 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-widest text-cocoa shadow-xs md:px-3 md:py-1 md:text-xs"
                          style={
                            {
                              "--lx": `${pos.labelX}px`,
                              "--ly": `${pos.labelY}px`,
                              transform:
                                "translate(calc(var(--lx) * var(--l-scale, 1)), calc(var(--ly) * var(--l-scale, 1)))",
                            } as React.CSSProperties
                          }
                        >
                          {market}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Frosted Bottom Card: Consistent, Every Batch. */}
              <div
                ref={consistentCardRef}
                className="absolute inset-x-0 bottom-5 z-50 flex flex-col items-center justify-center px-4 text-center md:bottom-14 md:px-6"
              >
                <div className="rounded-3xl border border-white/50 bg-cream/85 px-6 py-4 shadow-[0_8px_32px_rgba(58,35,24,0.1)] md:bg-cream/55 md:px-10 md:py-6 md:backdrop-blur-md">
                  <h2 className="font-display text-2xl font-black uppercase tracking-tight text-cocoa md:text-5xl">
                    Consistent,
                    <br />
                    Every Batch.
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-[10px] font-bold uppercase tracking-widest text-ash md:mt-3 md:text-sm">
                    Controlled production, repeatable results.
                  </p>
                </div>
              </div>
            </div>

            {/* BEAT 3: Circular Shelf-Dial on Cocoa (#3A2318) */}
            <div
              ref={beat3Ref}
              className="shelf-dial pointer-events-none absolute inset-0 flex items-center justify-center bg-cocoa/95"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(232,200,154,0.12)_0%,transparent_58%)]"
              />

              <div className="relative flex items-center justify-center">
                <svg
                  width="440"
                  height="440"
                  viewBox="0 0 400 400"
                  aria-hidden="true"
                  className="h-[min(340px,78vw)] w-[min(340px,78vw)] opacity-75 md:h-[min(440px,64vh)] md:w-[min(440px,64vh)]"
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="160"
                    fill="none"
                    stroke="#E8C89A"
                    strokeWidth="2"
                    strokeOpacity="0.16"
                  />
                  <circle
                    ref={dialCircleRef}
                    cx="200"
                    cy="200"
                    r="160"
                    fill="none"
                    stroke="#E8C89A"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="1005.3"
                    strokeDashoffset="1005.3"
                    className="origin-center rotate-180"
                  />
                </svg>

                {milestones.map((milestone, idx) => {
                  const coords = [
                    { x: -1, y: 0 },
                    { x: -0.5, y: -0.866 },
                    { x: 0.5, y: -0.866 },
                    { x: 1, y: 0 },
                  ][idx] ?? { x: 1, y: 0 };
                  const isLit = idx <= activeMilestone;

                  return (
                    <div
                      key={milestone.stage}
                      className="absolute inset-0 flex items-center justify-center"
                      style={{
                        transform: `translate(calc(${coords.x} * min(230px, 34vw, 34vh)), calc(${coords.y} * min(230px, 34vw, 34vh)))`,
                      }}
                    >
                      <div
                        className={`flex items-center gap-2.5 transition-all duration-300 ${
                          isLit ? "text-cream opacity-100" : "text-dough/60 opacity-45"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                            isLit ? "bg-dough shadow-[0_0_8px_rgba(232,200,154,0.85)]" : "bg-dough/40"
                          }`}
                        />
                        <span className="whitespace-nowrap text-[10px] font-black uppercase tracking-widest md:text-xs">
                          {milestone.stage}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                ref={shelfCardRef}
                className="absolute inset-x-0 bottom-14 z-50 flex justify-center px-6 text-center"
              >
                <div className="flex flex-col items-center rounded-3xl border border-white/15 bg-espresso/55 px-10 py-6 shadow-[0_12px_36px_rgba(0,0,0,0.28)] backdrop-blur-md">
                  <h2 className="font-display text-4xl font-black uppercase tracking-tight text-cream md:text-5xl">
                    {shelfTitle}
                  </h2>
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-caramel text-cream">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <p className="max-w-md text-left text-xs font-bold uppercase tracking-widest text-dough md:text-sm">
                      {shelfSubtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Reduced-Motion static fallback */}
      <section
        className={`bg-cream py-20 sm:py-24 ${reducedMotion ? "block" : "hidden"}`}
      >
        <Container className="space-y-16">
          <Reveal className="text-center">
            <div className="mx-auto mb-4 h-24 w-24">
              <Image
                src={cookieImage}
                alt=""
                width={96}
                height={96}
                aria-hidden="true"
                className="h-full w-full rounded-full object-contain drop-shadow-xl"
              />
            </div>
            <p className="font-display text-7xl font-black text-cocoa">
              <CountUp target={pinNumber} />
            </p>
            <h2 className="mt-2 font-display text-3xl font-black uppercase text-cocoa">
              {yearsHeading}
            </h2>
            <p className="mt-2 text-base text-ash">{yearsSupport}</p>
          </Reveal>

          <Reveal className="rounded-3xl border border-espresso/12 bg-white/80 p-6 text-center shadow-soft">
            <h3 className="font-display text-2xl font-black text-espresso sm:text-3xl">
              {ringHeading}
            </h3>
            <p className="mt-2 text-sm text-ash sm:text-base">{ringSupport}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {clusterMarkets.map((market) => (
                <span
                  key={`m-c-${market}`}
                  className="rounded-full bg-cream-deep px-3 py-1 text-xs font-bold uppercase tracking-wider text-espresso"
                >
                  {market}
                </span>
              ))}
            </div>

            <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">
              {steps.map((item) => (
                <div
                  key={`m-st-${item.step}`}
                  className="flex items-center gap-3 rounded-xl border border-espresso/10 bg-cream p-3.5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-caramel text-white">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-base font-black text-espresso">
                      {item.title}
                    </p>
                    <p className="text-xs text-ash">{item.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <div>
            <Reveal className="text-center">
              <h3 className="font-display text-3xl font-black text-espresso">
                {shelfTitle}
              </h3>
              <p className="mt-2 text-base text-ash">{shelfSubtitle}</p>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {milestones.map((milestone) => (
                <Reveal key={`m-sh-${milestone.stage}`}>
                  <article className="rounded-2xl border border-espresso/10 bg-white/85 p-5 shadow-soft">
                    <span className="inline-block rounded-full bg-caramel px-3 py-1 text-xs font-black uppercase tracking-wider text-white">
                      {milestone.stage}
                    </span>
                    <h4 className="mt-3 font-display text-lg font-bold text-espresso">
                      {milestone.title}
                    </h4>
                    <p className="mt-1.5 text-sm text-espresso/80">
                      {milestone.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
