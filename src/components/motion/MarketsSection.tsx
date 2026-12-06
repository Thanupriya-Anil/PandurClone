"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import type { MarketRegion } from "@/data/content";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { gsap, ScrollTrigger, useGSAP, useReducedMotion } from "@/lib/gsap";

interface MarketsSectionProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  badgeText: string;
  finaleEyebrow?: string;
  finaleTitle?: string;
  finaleBody?: string;
  finaleChips?: readonly string[];
  items: readonly MarketRegion[];
}

const DOT_COLORS = [
  "#C5221F",
  "#8A5A2B",
  "#6B4A32",
  "#355320",
  "#7C5808",
  "#C5221F",
  "#2F6B3B",
];

// Coordinates along the UAE coastline silhouette (viewBox 0 0 120 80)
const UAE_RADAR_POINTS = [
  { x: 44, y: 54 }, // Abu Dhabi
  { x: 74, y: 31 }, // Dubai
  { x: 80, y: 26 }, // Sharjah
  { x: 84, y: 22 }, // Ajman
  { x: 88, y: 18 }, // Umm Al Quwain
  { x: 96, y: 12 }, // Ras Al Khaimah
  { x: 102, y: 25 }, // Fujairah
] as const;

// Shared coordinate system for the vertical route world (1000 x WORLD_HEIGHT)
const WORLD_WIDTH = 1000;
const INTRO_Y = 440;
const STATION_START_Y = 820;
const STATION_STEP_Y = 440;
const LEFT_CARD_EDGE_X = 390; // 39% -> touches right edge of left-side cards
const RIGHT_CARD_EDGE_X = 610; // 61% -> touches left edge of right-side cards

export function MarketsSection({
  eyebrow,
  heading,
  subheading,
  badgeText,
  finaleEyebrow = "The UAE Standard",
  finaleTitle = "Eight markets. One taste.",
  finaleBody = "From Khorfakkan ovens with 45 years of craft, facing out across every major retail shelf in the Emirates.",
  finaleChips = [
    "Abu Dhabi",
    "Dubai",
    "Sharjah",
    "Ajman",
    "Umm Al Quwain",
    "Ras Al Khaimah",
    "Fujairah",
  ],
  items,
}: MarketsSectionProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const introCardRef = useRef<HTMLDivElement | null>(null);
  const finaleCardRef = useRef<HTMLDivElement | null>(null);
  const activeTrailRef = useRef<SVGPathElement | null>(null);
  const cookieOrbRef = useRef<HTMLDivElement | null>(null);

  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [routeProgress, setRouteProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 1024);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { routePathD, worldHeight, waypoints, finaleCenterY } = useMemo(() => {
    const leftEdgeX = isMobile ? 730 : LEFT_CARD_EDGE_X;
    const rightEdgeX = isMobile ? 270 : RIGHT_CARD_EDGE_X;
    const stepY = isMobile ? 540 : STATION_STEP_Y;

    const pts = items.map((_, idx) => ({
      x: isMobile
        ? idx % 2 === 0
          ? rightEdgeX // on mobile, 01/03/05/07 sit right with left border at 270
          : leftEdgeX  // on mobile, 02/04/06 sit left with right border at 730
        : idx % 2 === 0
          ? leftEdgeX
          : rightEdgeX,
      y: STATION_START_Y + idx * stepY,
    }));
    const lastPt = pts[pts.length - 1] ?? { x: leftEdgeX, y: STATION_START_Y };
    const endY = lastPt.y + 380;
    const totalH = endY + 420;

    let d = `M 500 ${INTRO_Y}`;
    const first = pts[0];
    if (first) {
      d += ` C 500 ${INTRO_Y + 170}, ${first.x} ${first.y - 170}, ${first.x} ${first.y}`;
    }
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const cpOffset = Math.round(stepY * 0.46);
      d += ` C ${a.x} ${a.y + cpOffset}, ${b.x} ${b.y - cpOffset}, ${b.x} ${b.y}`;
    }
    d += ` C ${lastPt.x} ${lastPt.y + 170}, 500 ${endY - 170}, 500 ${endY}`;

    return {
      routePathD: d,
      worldHeight: totalH,
      waypoints: pts,
      finaleCenterY: endY,
    };
  }, [items, isMobile]);

  useGSAP(
    () => {
      const track = trackRef.current;
      const world = worldRef.current;
      const introCard = introCardRef.current;
      const finaleCard = finaleCardRef.current;
      const trail = activeTrailRef.current;
      const cookieOrb = cookieOrbRef.current;

      if (
        !track ||
        !world ||
        !introCard ||
        !finaleCard ||
        !trail ||
        !cookieOrb ||
        reducedMotion
      ) {
        return;
      }

      const trailLen = trail.getTotalLength();
      gsap.set(trail, { strokeDasharray: trailLen, strokeDashoffset: trailLen });
      gsap.set(cookieOrb, { xPercent: -50, yPercent: -50 });
      gsap.set(finaleCard, { opacity: 0, y: 24, scale: 0.96 });

      const st = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          const vh = window.innerHeight || 900;
          const finaleThreshold = 0.88;

          const pathP = Math.min(1, p / 0.94);
          gsap.set(trail, { strokeDashoffset: trailLen * (1 - pathP) });

          const pt = trail.getPointAtLength(pathP * trailLen);
          gsap.set(cookieOrb, {
            left: `${(pt.x / WORLD_WIDTH) * 100}%`,
            top: `${pt.y}px`,
            rotation: p * 820,
          });

          let closestIdx = 0;
          let bestDist = Infinity;
          waypoints.forEach((wp, idx) => {
            const dist = Math.abs(pt.y - wp.y);
            if (dist < bestDist) {
              bestDist = dist;
              closestIdx = idx;
            }
          });
          setActiveIndex(closestIdx);
          setRouteProgress(
            Math.max(0, Math.min(1, (pt.y - INTRO_Y) / (finaleCenterY - INTRO_Y)))
          );

          const cameraY =
            p <= 0.05
              ? (vh * 0.5 - (INTRO_Y - 120))
              : p < finaleThreshold
                ? vh * 0.52 - pt.y
                : vh * 0.52 - finaleCenterY;

          gsap.set(world, { y: cameraY });

          const introFade = Math.max(0, 1 - Math.max(0, p - 0.03) / 0.09);
          gsap.set(introCard, { opacity: introFade });

          if (p >= finaleThreshold) {
            const finP = Math.min(1, (p - finaleThreshold) / 0.08);
            gsap.set(finaleCard, {
              opacity: finP,
              y: (1 - finP) * 24,
              scale: 0.96 + finP * 0.04,
            });
          } else {
            gsap.set(finaleCard, { opacity: 0, y: 24, scale: 0.96 });
          }
        },
      });

      return () => {
        st.kill();
      };
    },
    { scope: trackRef, dependencies: [reducedMotion, waypoints, finaleCenterY] }
  );

  const activeColor = DOT_COLORS[activeIndex % DOT_COLORS.length];
  const activeRadarPt = UAE_RADAR_POINTS[activeIndex] ?? UAE_RADAR_POINTS[0];

  return (
    <section
      id="markets"
      ref={trackRef}
      aria-label="Pandur UAE Shelf Presence"
      className={`relative bg-cream ${
        reducedMotion ? "py-16 md:py-24" : "h-[740vh] py-0 md:h-[820vh]"
      }`}
    >
      {/* Continuous Sticky S-Curve Touchpoint Route (All Viewports) */}
      {!reducedMotion ? (
        <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden">
          {/* Top micro cue */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-30 pt-8 text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-ash/80">
              Scroll to explore the route
            </span>
          </div>

          {/* Scrolling Unified World Container (SVG + Stations share exact coordinate space) */}
          <div className="pointer-events-none relative h-full w-full">
            <div
              ref={worldRef}
              className="relative mx-auto w-full max-w-[1200px]"
              style={{ height: `${worldHeight}px` }}
            >
              {/* Unified S-Curve SVG directly touching every card's edge node */}
              <svg
                viewBox={`0 0 ${WORLD_WIDTH} ${worldHeight}`}
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              >
                <path
                  d={routePathD}
                  fill="none"
                  stroke="#D8CFC5"
                  strokeWidth="2.5"
                  strokeDasharray="6 8"
                />
                <path
                  ref={activeTrailRef}
                  d={routePathD}
                  fill="none"
                  stroke={activeColor}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  style={{ transition: "stroke 250ms ease" }}
                />
              </svg>

              {/* Intro Card sitting right above curve start (INTRO_Y) */}
              <div
                ref={introCardRef}
                className="pointer-events-none absolute left-1/2 z-20 w-full max-w-xl -translate-x-1/2 -translate-y-full px-6 pb-8"
                style={{ top: `${INTRO_Y - 24}px` }}
              >
                <div className="rounded-3xl border border-espresso/10 bg-[#FFFDF9]/95 px-10 py-10 text-center shadow-[0_18px_42px_rgba(34,31,31,0.06)] backdrop-blur-md">
                  <span className="text-eyebrow block text-caramel">{eyebrow}</span>
                  <h2 className="mt-2 font-display text-4xl font-black tracking-tight text-espresso xl:text-5xl">
                    {heading}
                  </h2>
                  <p className="mt-3 text-base font-medium leading-relaxed text-ash">
                    {subheading}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-cream shadow-xs">
                    {badgeText}
                  </div>
                </div>
              </div>

              {/* 7 Emirate Stations */}
              {items.map((market, index) => {
                const isCardLeft = isMobile ? index % 2 !== 0 : index % 2 === 0;
                const wp = waypoints[index];
                const cardDot = DOT_COLORS[index % DOT_COLORS.length];
                const isCurrent = index === activeIndex;

                return (
                  <div
                    key={`world-${market.id}`}
                    className="absolute inset-x-0 z-20 -translate-y-1/2"
                    style={{ top: `${wp.y}px` }}
                  >
                    {isCardLeft ? (
                      <>
                        <div
                          className="absolute top-1/2 -translate-y-1/2"
                          style={
                            isMobile
                              ? { right: "27%", width: "68%" }
                              : { right: "61%", width: "33%" }
                          }
                        >
                          <article
                            className={`relative rounded-3xl border bg-[#FFFDF9]/96 p-5 transition-all duration-300 lg:p-7 ${
                              isCurrent
                                ? "scale-100 border-espresso/20 opacity-100 shadow-[0_18px_42px_rgba(34,31,31,0.1)]"
                                : "scale-[0.97] border-espresso/10 opacity-45 shadow-soft"
                            }`}
                          >
                            {isCurrent ? (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-5 top-1/2 z-20 h-10 w-10 -translate-y-1/2 animate-ping rounded-full opacity-25"
                                style={{ backgroundColor: cardDot }}
                              />
                            ) : null}
                            <span
                              aria-hidden="true"
                              className="absolute -right-3.5 top-1/2 z-30 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border transition-transform duration-300"
                              style={{
                                borderColor: isCurrent ? cardDot : "#C7BDB2",
                                backgroundColor: "#FFFDF9",
                                transform: isCurrent ? "scale(1.1)" : "scale(0.85)",
                              }}
                            >
                              <span
                                className="h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: isCurrent ? cardDot : "#A59B90" }}
                              />
                            </span>

                            <div className="flex items-center justify-between gap-2 border-b border-espresso/8 pb-2.5 lg:pb-3">
                              <div className="flex items-center gap-2">
                                <span
                                  aria-hidden="true"
                                  className="h-2 w-2 rounded-full"
                                  style={{ backgroundColor: cardDot }}
                                />
                                <span className="text-[0.6rem] font-black uppercase tracking-[0.2em] text-caramel lg:text-[0.65rem]">
                                  {market.marketLabel}
                                </span>
                              </div>
                              <span className="text-[0.58rem] font-bold uppercase tracking-wider text-ash lg:text-[0.62rem]">
                                {market.region}
                              </span>
                            </div>
                            <h3 className="mt-3 font-display text-2xl font-black tracking-tight text-espresso lg:mt-4 lg:text-3xl">
                              {market.placeName}
                            </h3>
                            <p className="mt-1.5 text-xs font-medium leading-relaxed text-espresso/80 lg:mt-2 lg:text-sm">
                              {market.description}
                            </p>
                          </article>
                        </div>

                        <div
                          className="absolute flex justify-center lg:top-1/2 lg:-translate-y-1/2 lg:justify-start"
                          style={
                            isMobile
                              ? { left: "12%", top: "95px", width: "48%" }
                              : { left: "58%", width: "30%" }
                          }
                        >
                          <div className="relative aspect-[4/3] w-full max-w-[180px] lg:max-w-[350px]">
                            <Image
                              src={market.image}
                              alt={market.imageAlt}
                              fill
                              sizes="(max-width: 1024px) 48vw, 28vw"
                              loading="eager"
                              className="object-contain drop-shadow-[0_14px_28px_rgba(34,31,31,0.12)]"
                            />
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div
                          className="absolute flex justify-center lg:top-1/2 lg:-translate-y-1/2 lg:justify-end"
                          style={
                            isMobile
                              ? { right: "12%", top: "95px", width: "48%" }
                              : { right: "58%", width: "30%" }
                          }
                        >
                          <div className="relative aspect-[4/3] w-full max-w-[180px] lg:max-w-[350px]">
                            <Image
                              src={market.image}
                              alt={market.imageAlt}
                              fill
                              sizes="(max-width: 1024px) 48vw, 28vw"
                              loading="eager"
                              className="object-contain drop-shadow-[0_14px_28px_rgba(34,31,31,0.12)]"
                            />
                          </div>
                        </div>

                        <div
                          className="absolute top-1/2 -translate-y-1/2"
                          style={
                            isMobile
                              ? { left: "27%", width: "68%" }
                              : { left: "61%", width: "33%" }
                          }
                        >
                          <article
                            className={`relative rounded-3xl border bg-[#FFFDF9]/96 p-5 transition-all duration-300 lg:p-7 ${
                              isCurrent
                                ? "scale-100 border-espresso/20 opacity-100 shadow-[0_18px_42px_rgba(34,31,31,0.1)]"
                                : "scale-[0.97] border-espresso/10 opacity-45 shadow-soft"
                            }`}
                          >
                            {isCurrent ? (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -left-5 top-1/2 z-20 h-10 w-10 -translate-y-1/2 animate-ping rounded-full opacity-25"
                                style={{ backgroundColor: cardDot }}
                              />
                            ) : null}
                            <span
                              aria-hidden="true"
                              className="absolute -left-3.5 top-1/2 z-30 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border transition-transform duration-300"
                              style={{
                                borderColor: isCurrent ? cardDot : "#C7BDB2",
                                backgroundColor: "#FFFDF9",
                                transform: isCurrent ? "scale(1.1)" : "scale(0.85)",
                              }}
                            >
                              <span
                                className="h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: isCurrent ? cardDot : "#A59B90" }}
                              />
                            </span>

                            <div className="flex items-center justify-between gap-2 border-b border-espresso/8 pb-2.5 lg:pb-3">
                              <div className="flex items-center gap-2">
                                <span
                                  aria-hidden="true"
                                  className="h-2 w-2 rounded-full"
                                  style={{ backgroundColor: cardDot }}
                                />
                                <span className="text-[0.6rem] font-black uppercase tracking-[0.2em] text-caramel lg:text-[0.65rem]">
                                  {market.marketLabel}
                                </span>
                              </div>
                              <span className="text-[0.58rem] font-bold uppercase tracking-wider text-ash lg:text-[0.62rem]">
                                {market.region}
                              </span>
                            </div>
                            <h3 className="mt-3 font-display text-2xl font-black tracking-tight text-espresso lg:mt-4 lg:text-3xl">
                              {market.placeName}
                            </h3>
                            <p className="mt-1.5 text-xs font-medium leading-relaxed text-espresso/80 lg:mt-2 lg:text-sm">
                              {market.description}
                            </p>
                          </article>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}

              {/* Rolling Golden Cookie riding the SVG route right between stations */}
              <div
                ref={cookieOrbRef}
                aria-hidden="true"
                className="pointer-events-none absolute z-30 h-14 w-14 will-change-transform"
                style={{ left: "50%", top: `${INTRO_Y}px` }}
              >
                <Image
                  src="/products/gcc-cookie.webp"
                  alt=""
                  width={120}
                  height={120}
                  loading="eager"
                  className="h-full w-full rounded-full object-contain drop-shadow-[0_10px_18px_rgba(58,35,24,0.28)]"
                />
              </div>

              {/* Finale Summary Card positioned centered at route end */}
              <div
                ref={finaleCardRef}
                className="pointer-events-none absolute left-1/2 z-25 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 px-6 opacity-0"
                style={{ top: `${finaleCenterY - 120}px` }}
              >
                <div className="rounded-3xl border border-espresso/10 bg-[#FFFDF9]/92 px-10 py-10 text-center shadow-[0_24px_56px_rgba(34,31,31,0.08)] backdrop-blur-md">
                  <span className="text-eyebrow block text-caramel">{finaleEyebrow}</span>
                  <h3 className="mt-2 font-display text-4xl font-black tracking-tight text-espresso xl:text-5xl">
                    {finaleTitle}
                  </h3>
                  <p className="mx-auto mt-3 max-w-lg text-sm font-medium leading-relaxed text-ash sm:text-base">
                    {finaleBody}
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {finaleChips.slice(0, 7).map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-espresso/12 bg-cream px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-espresso/80"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom HUD inside Sticky Container: IN STORE left + UAE RADAR right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-4 pb-5 md:px-8 md:pb-8 xl:px-12"
          >
            <div className="flex items-center gap-2.5 rounded-full border border-espresso/10 bg-[#FFFDF9]/92 px-3.5 py-2 shadow-soft backdrop-blur-md md:gap-3 md:px-4 md:py-2.5">
              <span className="text-[9px] font-black uppercase tracking-[0.18em] text-espresso md:text-[10px] md:tracking-[0.2em]">
                IN STORE
              </span>
              <span className="h-1 w-14 overflow-hidden rounded-full bg-espresso/12 md:w-24">
                <span
                  className="block h-full origin-left rounded-full bg-caramel transition-transform duration-150"
                  style={{ transform: `scaleX(${Math.max(0.06, routeProgress)})` }}
                />
              </span>
              <span className="font-display text-[10px] font-bold tabular-nums text-ash md:text-[11px]">
                0{items.length}
              </span>
            </div>

            <div className="rounded-2xl border border-espresso/10 bg-[#FFFDF9]/92 p-2.5 shadow-soft backdrop-blur-md md:p-3">
              <p className="mb-1 text-[8px] font-black uppercase tracking-[0.2em] text-ash md:mb-1.5 md:text-[9px]">
                UAE Radar
              </p>
              <svg viewBox="0 0 120 80" className="h-11 w-20 md:h-14 md:w-24">
                <path
                  d="M 16 60 L 42 54 L 68 38 L 88 18 L 99 10 L 106 24 L 96 36 L 78 44 L 74 62 L 32 70 Z"
                  fill="#EFE4D2"
                  stroke="#D6C6B2"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                {UAE_RADAR_POINTS.map((pt, idx) => (
                  <g key={`radar-${idx}`}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={idx === activeIndex ? 4 : 2.6}
                      fill={idx <= activeIndex ? activeColor : "#9E938B"}
                      opacity={idx <= activeIndex ? 1 : 0.65}
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={idx === activeIndex ? 1.4 : 0.9}
                      fill="#FFFFFF"
                    />
                  </g>
                ))}
                <circle
                  cx={activeRadarPt.x}
                  cy={activeRadarPt.y}
                  r={6.5}
                  fill="none"
                  stroke={activeColor}
                  strokeWidth="1"
                  opacity={0.45}
                />
              </svg>
            </div>
          </div>
        </div>
      ) : null}

      {/* Reduced-Motion static fallback */}
      <Container className={reducedMotion ? "block" : "hidden"}>
        <div className="mx-auto max-w-xl rounded-3xl border border-espresso/10 bg-[#FFFDF9]/95 px-6 py-8 text-center shadow-soft">
          <Reveal as="span" y={12} className="text-eyebrow block text-caramel">
            {eyebrow}
          </Reveal>
          <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-espresso sm:text-4xl">
            {heading}
          </h2>
          <Reveal as="p" delay={0.08} className="mt-3 text-sm font-medium text-ash sm:text-base">
            {subheading}
          </Reveal>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-espresso px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-cream">
            {badgeText}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {items.map((market, index) => (
            <TiltCard key={`m-${market.id}`} maxTilt={4} className="h-full">
              <article className="flex h-full flex-col items-center gap-4 rounded-3xl border border-espresso/10 bg-white/92 p-4 shadow-soft backdrop-blur-md sm:flex-row">
                <div className="w-full sm:w-1/2">
                  <div className="relative w-full rounded-3xl border border-espresso/10 bg-[#FFFDF9]/95 p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3 border-b border-espresso/8 pb-3">
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor: DOT_COLORS[index % DOT_COLORS.length],
                          }}
                        />
                        <span className="text-[0.65rem] font-black uppercase tracking-[0.22em] text-caramel">
                          {market.marketLabel}
                        </span>
                      </div>
                      <span className="text-[0.62rem] font-bold uppercase tracking-wider text-ash">
                        {market.region}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-black tracking-tight text-espresso sm:mt-4">
                      {market.placeName}
                    </h3>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-espresso/80 sm:text-sm">
                      {market.description}
                    </p>
                  </div>
                </div>

                <div className="flex w-full items-center justify-center p-2 sm:w-1/2">
                  <div className="relative aspect-[4/3] w-full max-w-[340px]">
                    <Image
                      src={market.image}
                      alt={market.imageAlt}
                      fill
                      sizes="(max-width: 768px) 90vw, 40vw"
                      loading="lazy"
                      className="object-contain drop-shadow-[0_12px_28px_rgba(34,31,31,0.12)] transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
