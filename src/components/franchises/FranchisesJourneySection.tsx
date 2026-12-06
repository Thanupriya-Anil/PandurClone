"use client";

import { useRef } from "react";
import Link from "next/link";
import { Compass, Globe2, PackageCheck, TrendingUp } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP, useReducedMotion } from "@/lib/gsap";
import { BittenCookieDoodle } from "@/components/BittenCookieDoodle";
import { SpotlightCard } from "@/components/SpotlightCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export interface FranchiseChannel {
  id: string;
  title: string;
  summary: string;
  tiltClass: string;
  whatsappText: string;
}

export interface FranchiseFitStep {
  title: string;
  detail: string;
  side: "left" | "right";
}

interface FranchisesJourneySectionProps {
  heading: string;
  subheading: string;
  channels: readonly FranchiseChannel[];
  whyHeading: string;
  whyPillars: readonly string[];
  fitHeading: string;
  fitSteps: readonly FranchiseFitStep[];
  constellationLabels: readonly { label: string; pos: "tl" | "tr" | "bl" | "br" }[];
  ringsHeading: string;
  processLabels: readonly string[];
  finaleHeading: string;
  finaleSubtitle: string;
  finalePrimaryLabel: string;
  finaleSecondaryLabel: string;
}

const SPOKE_COORDS = [
  { cx: 0, cy: -1 },
  { cx: 0.866025, cy: -0.5 },
  { cx: 0.866025, cy: 0.5 },
  { cx: 0, cy: 1 },
  { cx: -0.866025, cy: 0.5 },
  { cx: -0.866025, cy: -0.5 },
];

export function FranchisesJourneySection({
  heading,
  subheading,
  channels,
  whyHeading,
  whyPillars,
  fitHeading,
  fitSteps,
  constellationLabels,
  ringsHeading,
  processLabels,
  finaleHeading,
  finaleSubtitle,
  finalePrimaryLabel,
  finaleSecondaryLabel,
}: FranchisesJourneySectionProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const s0Ref = useRef<HTMLDivElement | null>(null);
  const s1Ref = useRef<HTMLDivElement | null>(null);
  const s2Ref = useRef<HTMLDivElement | null>(null);
  const s3Ref = useRef<HTMLDivElement | null>(null);
  const s4Ref = useRef<HTMLDivElement | null>(null);
  const s5Ref = useRef<HTMLDivElement | null>(null);
  const s6Ref = useRef<HTMLDivElement | null>(null);
  const s7Ref = useRef<HTMLDivElement | null>(null);
  const cornerLayerRef = useRef<HTMLDivElement | null>(null);
  const ringUaeRef = useRef<HTMLDivElement | null>(null);
  const ringGccRef = useRef<HTMLDivElement | null>(null);
  const ringBeyondRef = useRef<HTMLDivElement | null>(null);
  const fitPathRef = useRef<SVGPathElement | null>(null);
  const fitOrbRef = useRef<HTMLDivElement | null>(null);
  const hubLinesRef = useRef<SVGSVGElement | null>(null);
  const stepBarRef = useRef<HTMLDivElement | null>(null);
  const stepItemsRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track || reducedMotion) return;

      const stageRefs = [s0Ref, s1Ref, s2Ref, s3Ref, s4Ref, s5Ref, s6Ref, s7Ref];
      const windows: [number, number][] = [
        [0.0, 0.11],   // Stage 0: Hero
        [0.09, 0.28],  // Stage 1: 4 Partnership Cards
        [0.27, 0.42],  // Stage 2: Radial Why Partner
        [0.41, 0.56],  // Stage 3: S-Curve Partnership Fit
        [0.55, 0.68],  // Stage 4: Constellation Hub
        [0.67, 0.79],  // Stage 5: Expanding Concentric Rings
        [0.78, 0.89],  // Stage 6: Discover -> Connect -> Stock -> Grow
        [0.88, 1.0],   // Stage 7: Your Next Growth Move Starts Here
      ];

      const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

      const st = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.2,
        onUpdate: (self) => {
          const p = self.progress;

          stageRefs.forEach((ref, i) => {
            const el = ref.current;
            if (!el) return;
            const [start, end] = windows[i];
            const span = end - start;
            const local = (p - start) / span;
            const isFirst = i === 0;
            const isLast = i === stageRefs.length - 1;

            let opacity = 0;
            if (p >= start && p <= end) {
              const fadeIn = isFirst ? 1 : clamp01(local / 0.16);
              const fadeOut = isLast ? 1 : clamp01((1 - local) / 0.16);
              opacity = Math.min(fadeIn, fadeOut);
            } else if (isLast && p >= end) {
              opacity = 1;
            }

            const visible = opacity > 0.01;
            gsap.set(el, {
              opacity,
              display: visible ? "flex" : "none",
              scale:
                i === 0
                  ? 1 - clamp01(local) * 0.08
                  : i === 2
                    ? 0.92 + Math.sin(clamp01(local) * Math.PI * 0.5) * 0.08
                    : 1,
            });
          });

          // Corner 4-curve constellation during Stage 0->1 transition & Stage 7 Finale
          if (cornerLayerRef.current) {
            let drawCorner = 0;
            let cornerOp = 0;
            if (p >= 0.03 && p <= 0.17) {
              drawCorner = clamp01((p - 0.03) / 0.09);
              cornerOp = p > 0.13 ? clamp01((0.17 - p) / 0.04) : clamp01((p - 0.03) / 0.04);
            } else if (p >= 0.87) {
              drawCorner = clamp01((p - 0.87) / 0.08);
              cornerOp = clamp01((p - 0.87) / 0.04);
            }

            gsap.set(cornerLayerRef.current, { opacity: cornerOp });
            cornerLayerRef.current.querySelectorAll("path").forEach((pathEl) => {
              pathEl.style.strokeDasharray = "1";
              pathEl.style.strokeDashoffset = `${1 - drawCorner}`;
            });
            cornerLayerRef.current.querySelectorAll("circle").forEach((dotEl) => {
              gsap.set(dotEl, { opacity: drawCorner > 0.75 ? clamp01((drawCorner - 0.75) / 0.25) : 0 });
            });
          }

          // Animate S-curve draw & glowing orb in Stage 3
          if (fitPathRef.current && fitOrbRef.current) {
            const [start, end] = windows[3];
            const lp = clamp01((p - start) / (end - start));
            const draw = clamp01(lp / 0.72);
            fitPathRef.current.style.strokeDasharray = "1";
            fitPathRef.current.style.strokeDashoffset = `${1 - draw}`;

            try {
              const len = fitPathRef.current.getTotalLength();
              const pt = fitPathRef.current.getPointAtLength(len * draw);
              fitOrbRef.current.style.left = `${pt.x}%`;
              fitOrbRef.current.style.top = `${pt.y}%`;
            } catch {
              // ignore before layout
            }
          }

          // Animate Hub branch lines in Stage 4
          if (hubLinesRef.current) {
            const [start, end] = windows[4];
            const lp = clamp01((p - start) / (end - start));
            const draw = clamp01(lp / 0.6);
            hubLinesRef.current.querySelectorAll("path").forEach((pathEl) => {
              pathEl.style.strokeDasharray = "1";
              pathEl.style.strokeDashoffset = `${1 - draw}`;
            });
          }

          // Progressive concentric rings UAE -> GCC -> BEYOND in Stage 5
          if (ringUaeRef.current && ringGccRef.current && ringBeyondRef.current) {
            const [start, end] = windows[5];
            const lp = clamp01((p - start) / (end - start));
            gsap.set(ringUaeRef.current, { scale: clamp01(lp / 0.35) });
            gsap.set(ringGccRef.current, { scale: clamp01((lp - 0.22) / 0.38) });
            gsap.set(ringBeyondRef.current, { scale: clamp01((lp - 0.48) / 0.38) });
          }

          // Sequential 4 steps + progress bar in Stage 6 (Discover -> Connect -> Stock -> Grow)
          if (stepBarRef.current && stepItemsRef.current) {
            const [start, end] = windows[6];
            const lp = clamp01((p - start) / (end - start));
            gsap.set(stepBarRef.current, { scaleX: clamp01(lp / 0.78) });
            const items = Array.from(stepItemsRef.current.children);
            items.forEach((child, idx) => {
              const threshold = idx * 0.18;
              gsap.set(child, { opacity: clamp01((lp - threshold) / 0.16) });
            });
          }
        },
      });

      return () => st.kill();
    },
    { scope: trackRef, dependencies: [reducedMotion] }
  );

  if (reducedMotion) {
    return (
      <section className="bg-cream px-6 pb-16 pt-32">
        <div className="mx-auto max-w-6xl space-y-20 text-center">
          <div>
            <h1 className="font-display text-5xl font-black tracking-tight text-ink md:text-7xl">
              {heading}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-ash">{subheading}</p>
          </div>
          <div className="grid gap-8 text-left sm:grid-cols-2">
            {channels.map((c) => (
              <div key={c.id} className="rounded-[2rem] border border-ink/12 bg-white/60 p-8">
                <h2 className="text-title font-display font-black text-ink">{c.title}</h2>
                <p className="text-lead mb-6 mt-3 text-ash">{c.summary}</p>
                <WhatsAppButton variant="light" label="ENQUIRE VIA WHATSAPP" prefillText={c.whatsappText} className="w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={trackRef} className="relative h-[1000vh] w-full bg-cream md:h-[1200vh]">
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden perspective-[1200px]">
        {/* Stage 0: Hero */}
        <div
          ref={s0Ref}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center overflow-hidden px-6 text-center"
        >
          <h1 className="font-display text-5xl font-black tracking-tight text-ink md:text-7xl lg:text-9xl">
            LET&apos;S GROW
            <br />
            TOGETHER.
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium text-ash md:text-xl">
            {subheading}
          </p>
        </div>

        {/* Stage 1: 4 Partnership Channel Cards */}
        <div
          ref={s1Ref}
          className="pointer-events-auto absolute top-0 z-20 hidden min-h-screen w-full flex-col items-center justify-center"
          style={{ opacity: 0 }}
        >
          <div className="w-full max-w-7xl px-4 pb-20 pt-20 md:px-8 md:pt-[12vh]">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
              {channels.map((ch) => (
                <div key={ch.id} className={`h-full ${ch.tiltClass}`}>
                  <SpotlightCard
                    rx={32}
                    className="flex h-full flex-col rounded-[2rem] border border-ink/12 bg-white/75 p-7 md:p-9"
                  >
                    <BittenCookieDoodle className="h-9 w-9 text-red-deep md:h-10 md:w-10" />
                    <h2 className="text-title mt-5 font-display font-black text-ink">
                      {ch.title}
                    </h2>
                    <p className="text-lead mb-7 mt-2.5 text-ash">{ch.summary}</p>
                    <div className="mt-auto">
                      <WhatsAppButton
                        variant="light"
                        label="ENQUIRE VIA WHATSAPP"
                        prefillText={ch.whatsappText}
                        className="w-full !border !border-ink/10 !py-3 font-display text-xs font-bold uppercase tracking-wider hover:!border-red-deep/30 hover:!bg-white hover:!text-red-deep sm:text-sm"
                      />
                    </div>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stage 2: Radial Starburst — Why Partner With Pandur */}
        <div
          ref={s2Ref}
          className="pointer-events-none absolute inset-0 z-10 hidden flex-col items-center justify-center overflow-hidden"
          style={{ opacity: 0 }}
        >
          <h2 className="absolute top-[10vh] px-4 text-center font-display text-3xl font-black text-ink md:top-[14vh] md:text-5xl">
            {whyHeading}
          </h2>
          <div className="relative mt-10 flex h-[300px] w-[300px] items-center justify-center md:h-[500px] md:w-[500px]">
            <div className="z-20 flex h-20 w-20 items-center justify-center rounded-full border border-ink/10 bg-cream shadow-sm">
              <span className="font-display text-xs font-black tracking-widest text-ink">
                PANDUR
              </span>
            </div>
            <svg
              className="pointer-events-none absolute inset-0 z-0 h-full w-full"
              viewBox="-250 -250 500 500"
            >
              {SPOKE_COORDS.map((pt, idx) => (
                <line
                  key={idx}
                  x1={pt.cx * 210}
                  y1={pt.cy * 210}
                  x2={0}
                  y2={0}
                  stroke="var(--color-ink)"
                  strokeOpacity="0.2"
                  strokeWidth="1.2"
                />
              ))}
            </svg>
            {whyPillars.map((label, idx) => {
              const pt = SPOKE_COORDS[idx] ?? { cx: 0, cy: 0 };
              return (
                <div
                  key={label}
                  className="absolute rounded-xl border border-ink/8 bg-white/90 p-2.5 text-center shadow-sm md:p-3.5"
                  style={{
                    transform: `translate(${pt.cx * 175}px, ${pt.cy * 175}px)`,
                  }}
                >
                  <div className="mx-auto mb-1.5 h-2 w-2 rounded-full bg-red-deep" />
                  <p className="max-w-[90px] font-display text-[10px] font-bold leading-tight text-ink md:max-w-[125px] md:text-xs">
                    {label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stage 3: S-Curve Partnership Fit */}
        <div
          ref={s3Ref}
          className="pointer-events-none absolute inset-0 z-10 hidden flex-col items-center justify-center overflow-hidden"
          style={{ opacity: 0 }}
        >
          <h2 className="absolute top-[8vh] px-4 text-center font-display text-3xl font-black text-ink md:top-[12vh] md:text-5xl">
            {fitHeading}
          </h2>
          <div className="relative mx-auto mt-20 h-[66vh] w-full max-w-2xl md:mt-14">
            <div className="absolute inset-0 z-0">
              <svg
                className="h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <path
                  d="M 50 0 C 50 10, 10 15, 10 25 C 10 35, 90 40, 90 50 C 90 60, 10 65, 10 75 C 10 85, 50 90, 50 100"
                  fill="none"
                  stroke="rgba(169,83,36,0.2)"
                  strokeWidth="0.6"
                />
                <path
                  ref={fitPathRef}
                  d="M 50 0 C 50 10, 10 15, 10 25 C 10 35, 90 40, 90 50 C 90 60, 10 65, 10 75 C 10 85, 50 90, 50 100"
                  fill="none"
                  stroke="#A95324"
                  strokeWidth="1.2"
                  pathLength={1}
                />
              </svg>
              <div
                ref={fitOrbRef}
                className="absolute z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-deep shadow-[0_0_15px_rgba(197,34,31,0.7)]"
                style={{ left: "50%", top: "0%" }}
              />
            </div>

            <div className="relative z-10 flex h-full flex-col justify-between py-2">
              {fitSteps.map((step) => (
                <div
                  key={step.title}
                  className={`flex w-full items-center ${
                    step.side === "right" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[44vw] rounded-xl border border-ink/10 bg-white/92 p-3 shadow-sm md:w-56 md:p-4 ${
                      step.side === "right" ? "mr-4 md:mr-14" : "ml-4 md:ml-14"
                    }`}
                  >
                    <h3 className="font-display text-sm font-black leading-none text-ink md:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[10px] uppercase tracking-wider text-ash md:text-xs">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stage 4: Constellation Hub */}
        <div
          ref={s4Ref}
          className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center overflow-hidden"
          style={{ opacity: 0 }}
        >
          <div className="relative flex aspect-square w-full max-w-4xl items-center justify-center md:aspect-[16/9]">
            <div className="z-20 flex h-20 w-20 items-center justify-center rounded-full border border-ink/10 bg-white shadow-lg md:h-24 md:w-24">
              <span className="font-display text-sm font-black text-ink md:text-lg">
                PANDUR
              </span>
            </div>
            <svg
              ref={hubLinesRef}
              className="pointer-events-none absolute inset-0 z-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path d="M 50 50 Q 15 50 15 25" fill="none" stroke="#A95324" strokeWidth="0.6" pathLength={1} />
              <path d="M 50 50 Q 85 50 85 25" fill="none" stroke="#A95324" strokeWidth="0.6" pathLength={1} />
              <path d="M 50 50 Q 15 50 15 80" fill="none" stroke="#A95324" strokeWidth="0.6" pathLength={1} />
              <path d="M 50 50 Q 85 50 85 80" fill="none" stroke="#A95324" strokeWidth="0.6" pathLength={1} />
            </svg>
            {constellationLabels.map((node, idx) => {
              const posClass =
                node.pos === "tl"
                  ? "left-[4%] top-[14%] md:left-[10%] md:top-[20%]"
                  : node.pos === "tr"
                    ? "right-[4%] top-[14%] md:right-[10%] md:top-[20%]"
                    : node.pos === "bl"
                      ? "bottom-[12%] left-[4%] md:bottom-[14%] md:left-[10%]"
                      : "bottom-[12%] right-[4%] md:bottom-[14%] md:right-[10%]";
              return (
                <div
                  key={node.label}
                  className={`absolute z-10 rounded-full border border-ink/10 bg-white px-4 py-2 shadow-sm md:px-6 md:py-3 ${posClass}`}
                >
                  <div className="flex items-center gap-2 md:gap-3">
                    <span
                      className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-deep"
                      style={{ animationDelay: `${idx * 0.2}s` }}
                    />
                    <span className="text-[11px] font-bold tracking-wide text-ink md:text-sm">
                      {node.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stage 5: Progressive Expanding Concentric Market Rings */}
        <div
          ref={s5Ref}
          className="pointer-events-none absolute inset-0 z-10 hidden flex-col items-center justify-center overflow-hidden"
          style={{ opacity: 0 }}
        >
          <h2 className="absolute top-[10vh] max-w-2xl px-4 text-center font-display text-3xl font-black text-ink md:top-[15vh] md:text-5xl">
            {ringsHeading}
          </h2>
          <div className="relative mt-20 flex h-[50vmin] w-[50vmin] items-center justify-center">
            <div
              ref={ringUaeRef}
              className="absolute z-30 flex h-12 w-12 items-center justify-center rounded-full bg-red-deep"
              style={{ transform: "scale(0)" }}
            >
              <span className="absolute -top-8 text-xs font-bold text-ink">UAE</span>
            </div>
            <div
              ref={ringGccRef}
              className="absolute z-20 flex h-40 w-40 items-center justify-center rounded-full border-[1.5px] border-ash/35"
              style={{ transform: "scale(0)" }}
            >
              <span className="absolute -top-8 text-xs font-bold text-ash">GCC</span>
            </div>
            <div
              ref={ringBeyondRef}
              className="absolute z-10 flex h-80 w-80 items-center justify-center rounded-full border-[1.5px] border-ash/15"
              style={{ transform: "scale(0)" }}
            >
              <span className="absolute -top-8 text-xs font-bold text-ash/60">BEYOND</span>
            </div>
          </div>
        </div>

        {/* Stage 6: Sequential Discover -> Connect -> Stock -> Grow Bar */}
        <div
          ref={s6Ref}
          className="pointer-events-none absolute inset-0 z-10 hidden flex-col items-center justify-center overflow-hidden px-6 text-center"
          style={{ opacity: 0 }}
        >
          <div className="w-full max-w-4xl">
            <div ref={stepItemsRef} className="flex justify-between px-2 md:px-10">
              {[
                { label: processLabels[0] ?? "DISCOVER", Icon: Compass },
                { label: processLabels[1] ?? "CONNECT", Icon: Globe2 },
                { label: processLabels[2] ?? "STOCK", Icon: PackageCheck },
                { label: processLabels[3] ?? "GROW", Icon: TrendingUp },
              ].map(({ label, Icon }) => (
                <div key={label} className="flex w-1/4 flex-col items-center" style={{ opacity: 0 }}>
                  <Icon className="mb-2 h-6 w-6 text-red-deep md:mb-4 md:h-10 md:w-10" strokeWidth={1.6} />
                  <span className="font-display text-[10px] font-black text-ink md:text-sm lg:text-xl">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <div className="mx-auto mt-6 h-1 w-[90%] max-w-3xl overflow-hidden rounded-full bg-ink/10 md:mt-10 md:w-full">
              <div ref={stepBarRef} className="h-full origin-left bg-red-deep" style={{ transform: "scaleX(0)" }} />
            </div>
          </div>
        </div>

        {/* Stage 7: Standalone Growth Move CTA */}
        <div
          ref={s7Ref}
          className="pointer-events-auto absolute inset-0 z-40 hidden flex-col items-center justify-center overflow-hidden px-6 text-center"
          style={{ opacity: 0 }}
        >
          <h2 className="mx-auto mb-4 mt-10 max-w-4xl font-display text-3xl font-black text-ink md:mb-6 md:mt-20 md:text-6xl lg:text-7xl">
            {finaleHeading}
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-xl font-medium text-ash">
            {finaleSubtitle}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#enquire"
              className="w-full rounded-full bg-red-deep px-8 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-xl transition-colors hover:bg-ink sm:w-auto"
            >
              {finalePrimaryLabel}
            </a>
            <Link
              href="/contact"
              className="w-full rounded-full border-2 border-ink bg-transparent px-8 py-4 text-sm font-bold uppercase tracking-widest text-ink transition-colors hover:bg-ink/5 sm:w-auto"
            >
              {finaleSecondaryLabel}
            </Link>
          </div>
        </div>

        {/* Subtle 4-Corner Curved SVG Constellation */}
        <div
          ref={cornerLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          style={{ opacity: 0 }}
        >
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M 50 50 Q 30 20 15 20" fill="none" stroke="var(--color-ash)" strokeWidth="0.1" strokeLinecap="round" pathLength={1} />
            <path d="M 50 50 Q 70 20 85 20" fill="none" stroke="var(--color-ash)" strokeWidth="0.1" strokeLinecap="round" pathLength={1} />
            <path d="M 50 50 Q 30 80 15 80" fill="none" stroke="var(--color-ash)" strokeWidth="0.1" strokeLinecap="round" pathLength={1} />
            <path d="M 50 50 Q 70 80 85 80" fill="none" stroke="var(--color-ash)" strokeWidth="0.1" strokeLinecap="round" pathLength={1} />
            <circle cx="15" cy="20" r="0.5" fill="var(--color-ink)" />
            <circle cx="85" cy="20" r="0.5" fill="var(--color-ink)" />
            <circle cx="15" cy="80" r="0.5" fill="var(--color-ink)" />
            <circle cx="85" cy="80" r="0.5" fill="var(--color-ink)" />
          </svg>
        </div>
      </div>
    </section>
  );
}
