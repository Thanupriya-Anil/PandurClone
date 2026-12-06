"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, useReducedMotion } from "@/lib/gsap";

export interface ProcessStationItem {
  id: string;
  code: string;
  navLabel: string;
  description: string;
}

interface TechnicalManufacturingSectionProps {
  eyebrow: string;
  heading: string;
  subtitle: string;
  stations: readonly ProcessStationItem[];
}

export function TechnicalManufacturingSection({
  eyebrow,
  heading,
  subtitle,
  stations,
}: TechnicalManufacturingSectionProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const bgTrackRef = useRef<HTMLDivElement | null>(null);
  const midTrackRef = useRef<HTMLDivElement | null>(null);
  const fgTrackRef = useRef<HTMLDivElement | null>(null);
  const mixerBladesRef = useRef<SVGGElement | null>(null);
  const fan1Ref = useRef<SVGGElement | null>(null);
  const fan2Ref = useRef<SVGGElement | null>(null);
  const ovenBeltRef = useRef<SVGGElement | null>(null);
  const scanBeamRef = useRef<SVGPolygonElement | null>(null);
  const scanBadgeRef = useRef<SVGGElement | null>(null);
  const magWaveRef = useRef<SVGGElement | null>(null);

  const reducedMotion = useReducedMotion();
  const [activeStation, setActiveStation] = useState(0);

  useGSAP(
    () => {
      const track = trackRef.current;
      const bg = bgTrackRef.current;
      const mid = midTrackRef.current;
      const fg = fgTrackRef.current;

      if (!track || !mid || reducedMotion) {
        return;
      }

      // Subtle continuous mechanical loops for oven, mixer, cooling fans & magnetic field
      if (mixerBladesRef.current) {
        gsap.to(mixerBladesRef.current, {
          rotation: 360,
          duration: 3.2,
          repeat: -1,
          ease: "none",
          svgOrigin: "0 0",
          transformOrigin: "50% 50%",
        });
      }
      if (fan1Ref.current) {
        gsap.to(fan1Ref.current, {
          rotation: 360,
          duration: 1.8,
          repeat: -1,
          ease: "none",
          svgOrigin: "0 0",
          transformOrigin: "50% 50%",
        });
      }
      if (fan2Ref.current) {
        gsap.to(fan2Ref.current, {
          rotation: 360,
          duration: 1.8,
          repeat: -1,
          ease: "none",
          svgOrigin: "0 0",
          transformOrigin: "50% 50%",
        });
      }
      if (ovenBeltRef.current) {
        gsap.fromTo(
          ovenBeltRef.current,
          { x: -120 },
          { x: 120, duration: 5, repeat: -1, ease: "none" }
        );
      }
      if (magWaveRef.current) {
        gsap.fromTo(
          magWaveRef.current,
          { scale: 0.72, opacity: 0.3 },
          {
            scale: 1.04,
            opacity: 1,
            duration: 1.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            svgOrigin: "0 0",
            transformOrigin: "50% 50%",
          }
        );
      }

      const mm = gsap.matchMedia();

      // Desktop: Horizontal scroll-scrub across 6 full-viewport stations
      mm.add("(min-width: 768px)", () => {
        const count = stations.length;
        const maxShiftPct = -((count - 1) / count) * 100;

        const st = ScrollTrigger.create({
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            gsap.set(mid, { xPercent: p * maxShiftPct, yPercent: 0 });
            if (bg) gsap.set(bg, { xPercent: p * maxShiftPct * 0.5, yPercent: 0 });
            if (fg) gsap.set(fg, { xPercent: p * maxShiftPct * 1.15, yPercent: 0 });

            const idx = Math.min(count - 1, Math.max(0, Math.round(p * (count - 1))));
            setActiveStation(idx);

            if (scanBeamRef.current && scanBadgeRef.current) {
              const nearQuality = p > 0.45 && p < 0.75;
              gsap.set(scanBeamRef.current, { opacity: nearQuality ? 0.3 : 0 });
              gsap.set(scanBadgeRef.current, { opacity: nearQuality ? 1 : 0 });
            }
          },
        });

        return () => {
          st.kill();
        };
      });

      // Mobile: Vertical scrub across stacked stations
      mm.add("(max-width: 767px)", () => {
        const count = stations.length;
        const maxShiftPct = -((count - 1) / count) * 100;

        const st = ScrollTrigger.create({
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            gsap.set(mid, { yPercent: p * maxShiftPct, xPercent: 0 });
            if (bg) gsap.set(bg, { yPercent: p * maxShiftPct * 0.5, xPercent: 0 });

            const idx = Math.min(count - 1, Math.max(0, Math.round(p * (count - 1))));
            setActiveStation(idx);
          },
        });

        return () => {
          st.kill();
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: trackRef, dependencies: [reducedMotion, stations.length] }
  );

  if (reducedMotion) {
    return (
      <section className="relative bg-[#F3EEE4] py-20 text-[#33412B] sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-[#33412B]">
            {eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-black uppercase tracking-tight sm:text-5xl">
            {heading}
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#33412B]/75 sm:text-base">{subtitle}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stations.map((station) => (
              <article
                key={station.id}
                className="rounded-2xl border border-[#33412B]/15 bg-[#FBF8F1] p-6 shadow-sm"
              >
                <span className="font-display text-2xl font-black text-[#33412B]">
                  {station.code}
                </span>
                <p className="mt-2 text-sm text-[#33412B]/85">{station.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      aria-label="Technical Manufacturing Process"
      className="relative h-[560vh] bg-[#F3EEE4] md:h-[600vh]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden">
        {/* Top-left fixed heading overlay */}
        <div className="pointer-events-none absolute left-6 right-6 top-10 z-50 md:left-12 md:right-auto md:top-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[#33412B]">
            {eyebrow}
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-black uppercase tracking-tight text-[#33412B] md:text-5xl">
            {heading}
          </h2>
          <p className="mt-2 max-w-sm text-sm text-[#33412B]/70 md:text-base">
            {subtitle}
          </p>
        </div>

        {/* Multi-layer horizontal/vertical scrubbed blueprint */}
        <div className="relative z-10 flex h-full w-full items-center justify-center pt-20 md:pt-0">
          <div className="relative h-full w-full overflow-hidden">
            {/* Background dashed blueprint grid */}
            <div
              ref={bgTrackRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 flex h-[600vh] w-full flex-col opacity-20 md:h-full md:w-[600vw] md:flex-row"
            >
              {Array.from({ length: 12 }).map((_, cellIdx) => (
                <div
                  key={`grid-${cellIdx}`}
                  className="flex h-[50vh] w-full flex-none items-center justify-center border-b border-[#33412B] md:h-full md:w-[50vw] md:border-b-0 md:border-r"
                >
                  <svg viewBox="0 0 100 100" className="h-full w-full">
                    <rect
                      x="20"
                      y="20"
                      width="60"
                      height="60"
                      fill="none"
                      stroke="#33412B"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <line x1="10" y1="50" x2="90" y2="50" stroke="#33412B" strokeWidth="0.5" />
                    <line x1="50" y1="10" x2="50" y2="90" stroke="#33412B" strokeWidth="0.5" />
                  </svg>
                </div>
              ))}
            </div>

            {/* Middle Factory Conveyor + 6 Animated Machinery SVGs */}
            <div
              ref={midTrackRef}
              className="pointer-events-none absolute left-0 top-0 flex h-[600vh] w-full flex-col items-center justify-start md:h-full md:w-[600vw] md:flex-row"
            >
              {/* Conveyor Rail */}
              <div className="absolute bottom-0 left-1/2 top-0 z-0 w-8 -translate-x-1/2 border-x border-[#33412B]/40 bg-gradient-to-r from-[#D8B56A]/20 via-[#F3EEE4] to-[#D8B56A]/20 md:hidden" />
              <div className="absolute left-0 right-0 top-1/2 z-0 hidden h-16 -translate-y-1/2 border-y border-[#33412B]/40 bg-gradient-to-b from-[#D8B56A]/20 via-[#F3EEE4] to-[#D8B56A]/20 md:block" />

              {/* Station 01: MIXING */}
              <div className="relative z-10 flex h-[100vh] w-full flex-none items-center justify-center md:h-full md:w-[100vw]">
                <div className="absolute left-6 top-[18%] z-20 max-w-xs rounded-2xl border border-[#33412B]/10 bg-[#F3EEE4]/92 p-4 shadow-lg md:bottom-24 md:left-24 md:top-auto">
                  <span className="block font-display text-3xl font-black text-[#33412B] md:text-4xl">
                    {stations[0]?.code}
                  </span>
                  <p className="mt-2 text-xs font-medium text-[#33412B]/90 md:text-sm">
                    {stations[0]?.description}
                  </p>
                </div>
                <svg
                  viewBox="0 0 500 500"
                  className="h-[78vw] max-h-[560px] w-[78vw] max-w-[560px] md:h-[42vw] md:w-[42vw]"
                  role="img"
                  aria-label="Industrial dough mixing station"
                >
                  <rect x="150" y="350" width="160" height="50" rx="4" fill="#33412B" />
                  <rect x="120" y="380" width="220" height="20" rx="2" fill="#8A6B38" />
                  <path d="M 200 20 L 200 80 M 260 20 L 260 80" stroke="#33412B" strokeWidth="12" strokeLinecap="round" />
                  <path d="M 180 80 L 280 80 L 250 140 L 210 140 Z" fill="#F3EEE4" stroke="#33412B" strokeWidth="6" />
                  <circle cx="230" cy="110" r="15" fill="#D8B56A" />
                  <rect x="110" y="140" width="240" height="220" rx="40" fill="#F3EEE4" stroke="#33412B" strokeWidth="8" />
                  <path d="M 110 200 L 350 200 M 110 260 L 350 260" stroke="#33412B" strokeWidth="2" strokeDasharray="6 6" />
                  <circle cx="230" cy="250" r="70" fill="#E8E2D2" stroke="#33412B" strokeWidth="6" />
                  <rect x="50" y="200" width="60" height="100" rx="10" fill="#8A6B38" stroke="#33412B" strokeWidth="6" />
                  <circle cx="80" cy="230" r="15" fill="#F3EEE4" stroke="#33412B" strokeWidth="4" />
                  <circle cx="80" cy="270" r="15" fill="#F3EEE4" stroke="#33412B" strokeWidth="4" />
                  <path d="M 80 230 L 80 270" stroke="#33412B" strokeWidth="6" />
                  <defs>
                    <clipPath id="mixerWindowClip">
                      <circle cx="230" cy="250" r="66" />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#mixerWindowClip)">
                    <g transform="translate(230, 250)">
                      <g ref={mixerBladesRef}>
                        <circle cx="0" cy="0" r="12" fill="#33412B" />
                        <path
                          d="M 0 -100 L 0 100 M -100 0 L 100 0"
                          stroke="#33412B"
                          strokeWidth="12"
                          strokeLinecap="round"
                        />
                        <path
                          d="M 60 -60 L -60 60 M -60 -60 L 60 60"
                          stroke="#8A6B38"
                          strokeWidth="8"
                          strokeLinecap="round"
                        />
                      </g>
                    </g>
                  </g>
                  <rect x="360" y="160" width="60" height="150" rx="8" fill="#F3EEE4" stroke="#33412B" strokeWidth="6" />
                  <rect x="370" y="180" width="40" height="40" rx="2" fill="#33412B" />
                  <line x1="375" y1="200" x2="405" y2="200" stroke="#4D7130" strokeWidth="4" />
                  <circle cx="380" cy="250" r="8" fill="#D8B56A" />
                  <circle cx="400" cy="250" r="8" fill="#8A6B38" />
                  <circle cx="390" cy="280" r="10" fill="#4D7130" />
                </svg>
              </div>

              {/* Station 02: BAKING */}
              <div className="relative z-10 flex h-[100vh] w-full flex-none items-center justify-center md:h-full md:w-[100vw]">
                <div className="absolute left-6 top-[18%] z-20 max-w-xs rounded-2xl border border-[#33412B]/10 bg-[#F3EEE4]/92 p-4 shadow-lg md:bottom-24 md:left-24 md:top-auto">
                  <span className="block font-display text-3xl font-black text-[#33412B] md:text-4xl">
                    {stations[1]?.code}
                  </span>
                  <p className="mt-2 text-xs font-medium text-[#33412B]/90 md:text-sm">
                    {stations[1]?.description}
                  </p>
                </div>
                <svg
                  viewBox="0 0 700 500"
                  className="h-[60vw] max-h-[540px] w-[90vw] max-w-[780px] md:h-[38vw] md:w-[58vw]"
                  role="img"
                  aria-label="Multi-zone industrial baking oven"
                >
                  <path d="M 250 150 L 300 50 L 400 50 L 450 150 Z" fill="#E8E2D2" stroke="#33412B" strokeWidth="6" />
                  <line x1="350" y1="50" x2="350" y2="20" stroke="#33412B" strokeWidth="8" />
                  <rect x="50" y="150" width="600" height="220" rx="15" fill="#F3EEE4" stroke="#33412B" strokeWidth="8" />
                  <line x1="200" y1="150" x2="200" y2="370" stroke="#33412B" strokeWidth="6" />
                  <line x1="500" y1="150" x2="500" y2="370" stroke="#33412B" strokeWidth="6" />
                  <circle cx="125" cy="110" r="25" fill="#F3EEE4" stroke="#33412B" strokeWidth="6" />
                  <path d="M 125 110 L 140 100" stroke="#8A6B38" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="350" cy="110" r="25" fill="#F3EEE4" stroke="#33412B" strokeWidth="6" />
                  <path d="M 350 110 L 360 95" stroke="#8A6B38" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="575" cy="110" r="25" fill="#F3EEE4" stroke="#33412B" strokeWidth="6" />
                  <path d="M 575 110 L 560 100" stroke="#8A6B38" strokeWidth="4" strokeLinecap="round" />
                  <rect x="220" y="180" width="260" height="150" rx="8" fill="#D8B56A" opacity="0.3" />
                  <rect x="80" y="200" width="90" height="100" rx="10" fill="#E8E2D2" stroke="#33412B" strokeWidth="6" />
                  <rect x="230" y="200" width="240" height="100" rx="10" fill="none" stroke="#33412B" strokeWidth="6" />
                  <rect x="530" y="200" width="90" height="100" rx="10" fill="#E8E2D2" stroke="#33412B" strokeWidth="6" />
                  <path d="M 250 220 L 450 220 M 250 280 L 450 280" stroke="#8A6B38" strokeWidth="8" strokeDasharray="20 10" />
                  <defs>
                    <clipPath id="ovenBeltClip">
                      <rect x="80" y="200" width="540" height="100" />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#ovenBeltClip)">
                    <g ref={ovenBeltRef}>
                      {[150, 350, 550].map((trayX) => (
                        <g key={trayX}>
                          <rect x={trayX} y="260" width="100" height="12" rx="4" fill="#33412B" />
                          <circle cx={trayX + 20} cy="245" r="12" fill="#8A6B38" />
                          <circle cx={trayX + 50} cy="245" r="12" fill="#8A6B38" />
                          <circle cx={trayX + 80} cy="245" r="12" fill="#8A6B38" />
                        </g>
                      ))}
                    </g>
                  </g>
                </svg>
              </div>

              {/* Station 03: COOLING */}
              <div className="relative z-10 flex h-[100vh] w-full flex-none items-center justify-center md:h-full md:w-[100vw]">
                <div className="absolute left-6 top-[18%] z-20 max-w-xs rounded-2xl border border-[#33412B]/10 bg-[#F3EEE4]/92 p-4 shadow-lg md:bottom-24 md:left-24 md:top-auto">
                  <span className="block font-display text-3xl font-black text-[#33412B] md:text-4xl">
                    {stations[2]?.code}
                  </span>
                  <p className="mt-2 text-xs font-medium text-[#33412B]/90 md:text-sm">
                    {stations[2]?.description}
                  </p>
                </div>
                <svg
                  viewBox="0 0 600 500"
                  className="h-[66vw] max-h-[540px] w-[82vw] max-w-[680px] md:h-[40vw] md:w-[50vw]"
                  role="img"
                  aria-label="Ambient cooling tunnel"
                >
                  <rect x="50" y="150" width="500" height="20" fill="#33412B" />
                  <rect x="50" y="320" width="500" height="20" fill="#33412B" />
                  <path d="M 80 170 L 80 320 M 200 170 L 200 320 M 400 170 L 400 320 M 520 170 L 520 320" stroke="#33412B" strokeWidth="8" />
                  <defs>
                    <clipPath id="coolingFanClip">
                      <circle cx="0" cy="0" r="32" />
                    </clipPath>
                  </defs>
                  {[
                    { x: 140, fanRef: fan1Ref },
                    { x: 460, fanRef: fan2Ref },
                  ].map((fan, fIdx) => (
                    <g key={fIdx} transform={`translate(${fan.x}, 60)`}>
                      <rect x="-60" y="0" width="120" height="90" rx="10" fill="#F3EEE4" stroke="#33412B" strokeWidth="6" />
                      <rect x="-70" y="20" width="10" height="50" fill="#8A6B38" stroke="#33412B" strokeWidth="4" />
                      <rect x="60" y="20" width="10" height="50" fill="#8A6B38" stroke="#33412B" strokeWidth="4" />
                      <circle cx="0" cy="45" r="35" fill="#E8E2D2" stroke="#33412B" strokeWidth="4" />
                      <g transform="translate(0, 45)" clipPath="url(#coolingFanClip)">
                        <g ref={fan.fanRef}>
                          <path d="M 0 0 L 0 -29 A 29 29 0 0 1 19 -19 Z" fill="#33412B" />
                          <path d="M 0 0 L 29 0 A 29 29 0 0 1 19 19 Z" fill="#33412B" />
                          <path d="M 0 0 L 0 29 A 29 29 0 0 1 -19 19 Z" fill="#33412B" />
                          <path d="M 0 0 L -29 0 A 29 29 0 0 1 -19 -19 Z" fill="#33412B" />
                          <circle cx="0" cy="0" r="8" fill="#8A6B38" />
                        </g>
                      </g>
                    </g>
                  ))}
                  <path d="M 100 180 Q 150 250 200 180 T 300 180 T 400 180 T 500 180" fill="none" stroke="#D8B56A" strokeWidth="8" opacity="0.4" />
                  <path d="M 100 220 Q 150 290 200 220 T 300 220 T 400 220 T 500 220" fill="none" stroke="#D8B56A" strokeWidth="8" opacity="0.4" />
                  {[150, 250, 350, 450].map((cx) => (
                    <rect key={cx} x={cx} y="305" width="40" height="15" rx="5" fill="#8A6B38" />
                  ))}
                </svg>
              </div>

              {/* Station 04: QUALITY */}
              <div className="relative z-10 flex h-[100vh] w-full flex-none items-center justify-center md:h-full md:w-[100vw]">
                <div className="absolute left-6 top-[18%] z-20 max-w-xs rounded-2xl border border-[#33412B]/10 bg-[#F3EEE4]/92 p-4 shadow-lg md:bottom-24 md:left-24 md:top-auto">
                  <span className="block font-display text-3xl font-black text-[#33412B] md:text-4xl">
                    {stations[3]?.code}
                  </span>
                  <p className="mt-2 text-xs font-medium text-[#33412B]/90 md:text-sm">
                    {stations[3]?.description}
                  </p>
                </div>
                <svg
                  viewBox="0 0 500 500"
                  className="h-[78vw] max-h-[560px] w-[78vw] max-w-[560px] md:h-[42vw] md:w-[42vw]"
                  role="img"
                  aria-label="Automated quality control inspection arch"
                >
                  <path d="M 100 350 L 100 120 C 100 80 400 80 400 120 L 400 350" fill="none" stroke="#33412B" strokeWidth="20" strokeLinecap="square" />
                  <path d="M 120 350 L 120 140 C 120 100 380 100 380 140 L 380 350" fill="none" stroke="#8A6B38" strokeWidth="6" strokeLinecap="square" />
                  <rect x="200" y="50" width="100" height="60" rx="10" fill="#F3EEE4" stroke="#33412B" strokeWidth="8" />
                  <path d="M 230 110 L 270 110 L 280 150 L 220 150 Z" fill="#D8B56A" stroke="#33412B" strokeWidth="6" />
                  <circle cx="250" cy="150" r="15" fill="#33412B" />
                  <rect x="300" y="200" width="120" height="80" rx="5" fill="#33412B" stroke="#8A6B38" strokeWidth="6" />
                  <rect x="310" y="210" width="100" height="60" fill="#222" />
                  <path d="M 320 250 L 340 230 L 360 260 L 390 220" fill="none" stroke="#4D7130" strokeWidth="4" strokeLinecap="round" />
                  <polygon ref={scanBeamRef} points="230,150 270,150 350,330 150,330" fill="#4D7130" opacity="0" />
                  <rect x="210" y="315" width="80" height="25" rx="12" fill="#8A6B38" stroke="#33412B" strokeWidth="4" />
                  <g ref={scanBadgeRef} opacity="0">
                    <circle cx="250" cy="240" r="40" fill="#F3EEE4" stroke="#4D7130" strokeWidth="6" />
                    <path d="M 230 240 L 245 255 L 275 225" fill="none" stroke="#4D7130" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </svg>
              </div>

              {/* Station 05: PACKAGING */}
              <div className="relative z-10 flex h-[100vh] w-full flex-none items-center justify-center md:h-full md:w-[100vw]">
                <div className="absolute left-6 top-[18%] z-20 max-w-xs rounded-2xl border border-[#33412B]/10 bg-[#F3EEE4]/92 p-4 shadow-lg md:bottom-24 md:left-24 md:top-auto">
                  <span className="block font-display text-3xl font-black text-[#33412B] md:text-4xl">
                    {stations[4]?.code}
                  </span>
                  <p className="mt-2 text-xs font-medium text-[#33412B]/90 md:text-sm">
                    {stations[4]?.description}
                  </p>
                </div>
                <svg
                  viewBox="0 0 600 500"
                  className="h-[68vw] max-h-[540px] w-[84vw] max-w-[680px] md:h-[42vw] md:w-[52vw]"
                  role="img"
                  aria-label="Automated barrier packaging unit"
                >
                  <rect x="100" y="200" width="400" height="180" rx="20" fill="#F3EEE4" stroke="#33412B" strokeWidth="8" />
                  <rect x="80" y="380" width="440" height="30" rx="5" fill="#33412B" />
                  <path d="M 150 100 L 250 100 L 220 200 L 180 200 Z" fill="#E8E2D2" stroke="#33412B" strokeWidth="6" />
                  <circle cx="350" cy="100" r="60" fill="#D8B56A" stroke="#33412B" strokeWidth="6" />
                  <circle cx="350" cy="100" r="20" fill="#33412B" />
                  <path d="M 290 100 C 250 100 300 150 250 200" fill="none" stroke="#D8B56A" strokeWidth="8" />
                  <rect x="230" y="200" width="80" height="40" fill="#8A6B38" stroke="#33412B" strokeWidth="6" />
                  <rect x="210" y="270" width="120" height="30" rx="8" fill="#33412B" />
                  <rect x="420" y="220" width="60" height="100" rx="10" fill="#8A6B38" stroke="#33412B" strokeWidth="6" />
                  <circle cx="450" cy="250" r="15" fill="#4D7130" stroke="#33412B" strokeWidth="4" />
                  <rect x="320" y="270" width="120" height="60" rx="6" fill="#F3EEE4" stroke="#4D7130" strokeWidth="6" />
                  <path d="M 350 300 Q 380 280 410 300" fill="none" stroke="#D8B56A" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </div>

              {/* Station 06: MAGNETIC TESTING */}
              <div className="relative z-10 flex h-[100vh] w-full flex-none items-center justify-center md:h-full md:w-[100vw]">
                <div className="absolute left-6 top-[18%] z-20 max-w-xs rounded-2xl border border-[#33412B]/10 bg-[#F3EEE4]/92 p-4 shadow-lg md:bottom-24 md:left-24 md:top-auto">
                  <span className="block font-display text-3xl font-black text-[#33412B] md:text-4xl">
                    {stations[5]?.code}
                  </span>
                  <p className="mt-2 text-xs font-medium text-[#33412B]/90 md:text-sm">
                    {stations[5]?.description}
                  </p>
                </div>
                <svg
                  viewBox="0 0 500 500"
                  className="h-[78vw] max-h-[560px] w-[78vw] max-w-[560px] md:h-[42vw] md:w-[42vw]"
                  role="img"
                  aria-label="Magnetic testing station"
                >
                  <g id="magnetic-machine">
                    <path d="M 120 380 L 120 220 Q 120 180 160 180 L 340 180 Q 380 180 380 220 L 380 380" fill="none" stroke="#33412B" strokeWidth="16" strokeLinecap="round" />
                    <path d="M 150 380 L 150 220 Q 150 190 180 190 L 320 190 Q 350 190 350 220 L 350 380" fill="none" stroke="#8A6B38" strokeWidth="4" strokeLinecap="round" />
                    <rect x="180" y="150" width="140" height="180" rx="15" fill="#F3EEE4" stroke="#33412B" strokeWidth="8" />
                    <path d="M 50 320 L 450 320 M 50 340 L 450 340" stroke="#33412B" strokeWidth="6" />
                    <rect x="50" y="320" width="400" height="20" rx="4" fill="#E8E2D2" />
                    <line x1="50" y1="320" x2="450" y2="320" stroke="#33412B" strokeWidth="2" />
                    <line x1="50" y1="340" x2="450" y2="340" stroke="#33412B" strokeWidth="2" />
                    <circle cx="80" cy="330" r="10" fill="#8A6B38" />
                    <circle cx="150" cy="330" r="10" fill="#8A6B38" />
                    <circle cx="350" cy="330" r="10" fill="#8A6B38" />
                    <circle cx="420" cy="330" r="10" fill="#8A6B38" />
                    <rect x="220" y="305" width="60" height="15" rx="7.5" fill="#8A6B38" stroke="#33412B" strokeWidth="2" />
                    <circle cx="235" cy="312" r="2.5" fill="#33412B" opacity="0.4" />
                    <circle cx="265" cy="310" r="3" fill="#33412B" opacity="0.4" />
                    <rect x="210" y="180" width="80" height="40" rx="5" fill="#33412B" />
                    <rect x="225" y="220" width="50" height="20" fill="#8A6B38" stroke="#33412B" strokeWidth="4" />
                    <g transform="translate(250, 255)">
                      <g ref={magWaveRef} style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}>
                        <path d="M -20 -5 A 20 20 0 0 1 20 -5" fill="none" stroke="#D8B56A" strokeWidth="4" strokeLinecap="round" />
                        <path d="M -35 10 A 35 35 0 0 1 35 10" fill="none" stroke="#D8B56A" strokeWidth="4" strokeLinecap="round" />
                        <path d="M -50 25 A 50 50 0 0 1 50 25" fill="none" stroke="#D8B56A" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
                      </g>
                    </g>
                    <rect x="300" y="170" width="10" height="30" fill="#33412B" />
                    <circle cx="305" cy="160" r="8" fill="#4D7130" stroke="#33412B" strokeWidth="2" />
                    <rect x="195" y="160" width="30" height="10" rx="2" fill="#E8E2D2" />
                    <circle cx="240" cy="195" r="5" fill="#4D7130" />
                    <circle cx="260" cy="195" r="5" fill="#D8B56A" />
                  </g>
                </svg>
              </div>
            </div>

            {/* Subtle Foreground Diagonal Depth Bars */}
            <div
              ref={fgTrackRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-20 hidden h-full w-[600vw] md:block"
            >
              <div className="absolute left-[50vw] top-1/4 h-8 w-[180vw] rotate-45 bg-[#33412B] opacity-[0.06] blur-xs" />
              <div className="absolute left-[160vw] top-3/4 h-12 w-[180vw] -rotate-12 bg-[#8A6B38] opacity-[0.06] blur-xs" />
              <div className="absolute left-[340vw] top-1/2 h-14 w-[180vw] rotate-45 bg-[#33412B] opacity-[0.06] blur-xs" />
            </div>
          </div>
        </div>

        {/* Bottom Progress Step Footer */}
        <div className="pointer-events-none absolute bottom-10 left-4 right-4 z-50 flex items-center justify-between text-[8px] font-bold uppercase tracking-widest sm:left-6 sm:right-6 sm:text-[10px] md:left-12 md:right-12 md:text-xs">
          {stations.map((station, idx) => (
            <div key={`nav-${station.id}`} className="contents">
              <span
                className="whitespace-nowrap transition-colors duration-300"
                style={{
                  color:
                    idx === activeStation
                      ? "rgba(51, 65, 43, 1)"
                      : "rgba(51, 65, 43, 0.35)",
                }}
              >
                {station.navLabel}
              </span>
              {idx < stations.length - 1 ? (
                <div className="mx-1 h-px flex-1 bg-[#33412B]/20 sm:mx-2 md:mx-4" />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
