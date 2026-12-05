"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import type { ProcessStepItem } from "@/data/content";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/motion/Reveal";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";
import { getElementViewportCenter, setCookiePose } from "@/lib/cookieTravellerStore";

interface ProcessSectionProps {
  pinLength: number;
  ringHeading: string;
  ringSupport: string;
  clusterMarkets: readonly string[];
  bottomCardText: string;
  cloneCount: number;
  cookieImage: string;
  steps: readonly ProcessStepItem[];
}

export function ProcessSection({
  pinLength,
  ringHeading,
  ringSupport,
  clusterMarkets,
  bottomCardText,
  cloneCount,
  cookieImage,
  steps,
}: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const centerAnchorRef = useRef<HTMLDivElement | null>(null);
  const clonesWrapRef = useRef<HTMLDivElement | null>(null);
  const ringCardRef = useRef<HTMLDivElement | null>(null);
  const clusterWrapRef = useRef<HTMLDivElement | null>(null);
  const bottomCardRef = useRef<HTMLDivElement | null>(null);
  const processBarRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [filledSteps, setFilledSteps] = useState(0);

  const ringCoords = useMemo(() => {
    const count = Math.max(1, cloneCount);
    return Array.from({ length: count }, (_, idx) => {
      const angle = (idx / count) * Math.PI * 2 - Math.PI / 2;
      const radiusX = 250;
      const radiusY = 175;
      const clusterAngle = (idx / count) * Math.PI * 2;
      const clusterR = 52 + (idx % 2) * 26;

      return {
        id: idx,
        ringX: Math.round(Math.cos(angle) * radiusX),
        ringY: Math.round(Math.sin(angle) * radiusY),
        clusterX: Math.round(Math.cos(clusterAngle) * clusterR),
        clusterY: Math.round(Math.sin(clusterAngle) * clusterR),
      };
    });
  }, [cloneCount]);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const anchor = centerAnchorRef.current;
      const clonesWrap = clonesWrapRef.current;
      const ringCard = ringCardRef.current;
      const clusterWrap = clusterWrapRef.current;
      const bottomCard = bottomCardRef.current;
      const processBar = processBarRef.current;

      if (
        !section ||
        !anchor ||
        !clonesWrap ||
        !ringCard ||
        !clusterWrap ||
        !bottomCard ||
        !processBar ||
        reducedMotion
      ) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const clones = Array.from(
          clonesWrap.querySelectorAll<HTMLElement>("[data-cookie-clone]")
        );

        gsap.set(clones, { x: 0, y: 0, scale: 0.4, opacity: 0 });
        gsap.set(ringCard, { opacity: 0, y: 24 });
        gsap.set(clusterWrap, { opacity: 0, y: 16 });
        gsap.set(bottomCard, { opacity: 0, y: 20 });
        gsap.set(processBar, { scaleX: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: `+=${pinLength}`,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              const center = getElementViewportCenter(anchor);
              const shrink = p > 0.45 ? 1.15 - ((p - 0.45) / 0.55) * 0.2 : 1.15;
              setCookiePose({
                x: center.x,
                y: center.y,
                scale: shrink,
                rotation: p * 120,
                opacity: 1,
              });

              if (p < 0.55) {
                setFilledSteps(0);
              } else {
                const nodeProgress = (p - 0.55) / 0.4;
                const activeCount = Math.min(
                  steps.length,
                  Math.max(1, Math.ceil(nodeProgress * steps.length))
                );
                setFilledSteps(activeCount);
              }
            },
          },
        });

        // 1. Clones fan out into a circle around the glass card
        clones.forEach((clone, idx) => {
          const coord = ringCoords[idx];
          tl.to(
            clone,
            {
              x: coord.ringX,
              y: coord.ringY,
              scale: 1,
              opacity: 0.92,
              rotation: idx * 24,
              duration: 0.35,
              ease: "power3.out",
            },
            0.04
          );
        });

        tl.to(
          ringCard,
          { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" },
          0.12
        );

        // 2. Fade ring card, regroup clones into cluster + 5 market labels + bottom card
        tl.to(ringCard, { opacity: 0, y: -16, duration: 0.18 }, 0.42);

        clones.forEach((clone, idx) => {
          const coord = ringCoords[idx];
          tl.to(
            clone,
            {
              x: coord.clusterX,
              y: coord.clusterY,
              scale: 0.78,
              rotation: idx * 12,
              duration: 0.3,
              ease: "power2.inOut",
            },
            0.46
          );
        });

        tl.to(
          [clusterWrap, bottomCard],
          { opacity: 1, y: 0, stagger: 0.08, duration: 0.24, ease: "power2.out" },
          0.56
        );

        // 3. Process horizontal line fills across MIX, BAKE, COOL, CHECK, PACK
        tl.to(processBar, { scaleX: 1, duration: 0.38, ease: "none" }, 0.58);
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion, pinLength, ringCoords, steps.length] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-coconut/40 py-14 sm:py-20"
    >
      <Container className="relative z-10 flex flex-1 flex-col justify-between">
        {/* Desktop Pinned Cookie Ring + Cluster Stage */}
        <div className="relative my-auto hidden min-h-[430px] items-center justify-center lg:flex">
          <div
            ref={centerAnchorRef}
            data-cookie-anchor="scene-4"
            aria-hidden="true"
            className="pointer-events-none h-24 w-24"
          />

          {/* 10 cookie clones */}
          <div
            ref={clonesWrapRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            {ringCoords.map((coord) => (
              <div
                key={coord.id}
                data-cookie-clone
                className="absolute h-16 w-16"
              >
                <Image
                  src={cookieImage}
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                  className="h-full w-full rounded-full object-contain drop-shadow-md"
                />
              </div>
            ))}
          </div>

          {/* Center soft glass card */}
          <div
            ref={ringCardRef}
            className="relative z-10 max-w-md rounded-2xl border border-espresso/12 bg-cream/85 p-7 text-center shadow-card backdrop-blur-md"
          >
            <h2 className="font-display text-3xl font-bold text-espresso">
              {ringHeading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-espresso/80 sm:text-base">
              {ringSupport}
            </p>
          </div>

          {/* Cluster market labels + bottom card */}
          <div
            ref={clusterWrapRef}
            className="pointer-events-none absolute inset-x-0 top-6 flex flex-wrap justify-center gap-2.5"
          >
            {clusterMarkets.map((market) => (
              <span
                key={market}
                className="rounded-full border border-espresso/15 bg-cream/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-espresso shadow-soft"
              >
                {market}
              </span>
            ))}
          </div>

          <div
            ref={bottomCardRef}
            className="absolute bottom-2 rounded-2xl border border-espresso/12 bg-cream/95 px-6 py-3 text-center shadow-soft"
          >
            <p className="font-display text-lg font-semibold text-espresso">
              {bottomCardText}
            </p>
          </div>
        </div>

        {/* Desktop Process Horizontal Check-Dots */}
        <div className="mt-8 hidden lg:block">
          <div className="relative flex items-center justify-between">
            <div
              aria-hidden="true"
              className="absolute left-8 right-8 top-6 h-1 bg-espresso/15"
            >
              <div
                ref={processBarRef}
                className="h-full w-full origin-left bg-caramel"
                style={{ transform: reducedMotion ? "scaleX(1)" : "scaleX(0)" }}
              />
            </div>

            {steps.map((item, idx) => {
              const isFilled = reducedMotion || idx < filledSteps;
              return (
                <div
                  key={item.step}
                  className="relative z-10 flex w-44 flex-col items-center text-center"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 font-display text-sm font-bold transition-all duration-300 ${
                      isFilled
                        ? "scale-110 border-caramel bg-caramel text-cream shadow-soft"
                        : "border-espresso/25 bg-cream text-espresso/70"
                    }`}
                  >
                    {isFilled ? (
                      <Check className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      item.step
                    )}
                  </div>
                  <p className="mt-3 font-display text-xl font-bold uppercase tracking-wide text-espresso">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-espresso/75">{item.summary}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet & Reduced-Motion non-pinned layout */}
        <div className={reducedMotion ? "block" : "lg:hidden"}>
          <Reveal className="mx-auto max-w-xl text-center">
            <div className="mx-auto mb-5 h-24 w-24">
              <Image
                src={cookieImage}
                alt=""
                width={96}
                height={96}
                aria-hidden="true"
                className="h-full w-full rounded-full object-contain drop-shadow-lg"
              />
            </div>
            <h2 className="font-display text-3xl font-bold text-espresso sm:text-4xl">
              {ringHeading}
            </h2>
            <p className="mt-3 text-base text-espresso/80">{ringSupport}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {clusterMarkets.map((market) => (
                <span
                  key={`m-${market}`}
                  className="rounded-full bg-cream px-3 py-1 text-xs font-bold uppercase tracking-wider text-espresso"
                >
                  {market}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {steps.map((item) => (
              <Reveal key={`m-proc-${item.step}`}>
                <article className="flex items-start gap-4 rounded-2xl border border-espresso/10 bg-cream p-5 shadow-soft">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-caramel text-cream">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase text-espresso">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#9A3107]">
                      {item.summary}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-espresso/80">
                      {item.detail}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
