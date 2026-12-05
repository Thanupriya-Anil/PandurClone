"use client";

import { useRef } from "react";
import Image from "next/image";
import type { CutoutSpec, IngredientStoryBlock } from "@/data/content";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { gsap, ScrollTrigger, useGSAP, useReducedMotion } from "@/lib/gsap";
import { setCookiePose } from "@/lib/cookieTravellerStore";

interface IngredientJourneySectionProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  backgroundImage: string;
  backgroundImageAlt: string;
  finaleTopRightHeading: string;
  finaleImage: string;
  finaleImageAlt: string;
  cornerCutouts: readonly CutoutSpec[];
  blocks: readonly IngredientStoryBlock[];
}

const INGREDIENT_COORDS = [
  { left: "26%", top: "58%", crumbLeft: "28%", crumbTop: "64%", rot: 4, halo: "rgba(227, 194, 150, 0.42)" },
  { left: "70%", top: "58%", crumbLeft: "74%", crumbTop: "68%", rot: -4, halo: "rgba(221, 177, 102, 0.38)" },
  { left: "32%", top: "53%", crumbLeft: "36%", crumbTop: "59%", rot: 6, halo: "rgba(74, 107, 46, 0.25)" },
  { left: "70%", top: "58%", crumbLeft: "72%", crumbTop: "64%", rot: -6, halo: "rgba(233, 207, 79, 0.35)" },
] as const;

export function IngredientJourneySection({
  eyebrow,
  heading,
  subheading,
  backgroundImage,
  backgroundImageAlt,
  finaleTopRightHeading,
  finaleImage,
  finaleImageAlt,
  blocks,
}: IngredientJourneySectionProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const curvePathRef = useRef<SVGPathElement | null>(null);
  const rampTrackRef = useRef<SVGPathElement | null>(null);
  const cookieOrbRef = useRef<HTMLDivElement | null>(null);
  const finaleWrapRef = useRef<HTMLDivElement | null>(null);
  const plateCenterRef = useRef<HTMLDivElement | null>(null);
  const finaleHeadingRef = useRef<HTMLDivElement | null>(null);
  const crumbsWrapRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const track = trackRef.current;
      const stage = stageRef.current;
      const svg = svgRef.current;
      const curve = curvePathRef.current;
      const rampTrack = rampTrackRef.current;
      const cookieOrb = cookieOrbRef.current;
      const finaleWrap = finaleWrapRef.current;
      const plateCenter = plateCenterRef.current;
      const finaleHead = finaleHeadingRef.current;
      const crumbsWrap = crumbsWrapRef.current;

      if (
        !track ||
        !stage ||
        !svg ||
        !curve ||
        !cookieOrb ||
        reducedMotion ||
        blocks.length === 0
      ) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        // Ensure fixed CookieTraveller is hidden while local sticky cookie handles #cookie-journey
        setCookiePose({ opacity: 0 });

        const headers = Array.from(
          stage.querySelectorAll<HTMLElement>("[data-journey-header]")
        );
        const ingredients = Array.from(
          stage.querySelectorAll<HTMLElement>("[data-journey-ingredient]")
        );
        const crumbClusters = crumbsWrap ? Array.from(crumbsWrap.children) : [];

        const pathLen = curve.getTotalLength();
        gsap.set(curve, { strokeDasharray: pathLen, strokeDashoffset: pathLen });
        if (rampTrack) gsap.set(rampTrack, { opacity: 0.75 });

        // Clear CSS inline transform before letting GSAP own xPercent/yPercent exclusively
        if (finaleWrap) gsap.set(finaleWrap, { opacity: 0, xPercent: -37.1, yPercent: -52.0 });
        if (finaleHead) gsap.set(finaleHead, { opacity: 0, x: 36 });
        gsap.set(cookieOrb, { xPercent: -50, yPercent: -50, left: "16%", top: "36%" });

        headers.forEach((header, idx) => {
          gsap.set(header, { opacity: idx === 0 ? 1 : 0, y: idx === 0 ? 0 : 12 });
        });

        ingredients.forEach((item, idx) => {
          const rot = INGREDIENT_COORDS[idx]?.rot ?? 0;
          gsap.set(item, {
            opacity: idx === 0 ? 1 : 0,
            y: idx === 0 ? 0 : 18,
            scale: idx === 0 ? 1 : 0.9,
            rotation: rot,
          });
        });

        crumbClusters.forEach((cluster, idx) => {
          gsap.set(cluster, {
            opacity: idx === 0 ? 0.9 : 0,
            scale: idx === 0 ? 1 : 0.8,
          });
        });

        const count = blocks.length; // 4 ingredients + 1 Finale = 5 stages

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.55,
            invalidateOnRefresh: true,
            onEnter: () => setCookiePose({ opacity: 0 }),
            onUpdate: (self) => {
              const p = self.progress;
              const moveEnd = 0.74;

              // Measure live saucer center inside stageRef so cookie always lands cleanly on the plate
              const stageRect = stage.getBoundingClientRect();
              const plateRect = plateCenter?.getBoundingClientRect();
              const targetX =
                plateRect && stageRect.width > 0
                  ? `${plateRect.left - stageRect.left + plateRect.width / 2}px`
                  : "36%";
              const targetY =
                plateRect && stageRect.height > 0
                  ? `${plateRect.top - stageRect.top + plateRect.height / 2}px`
                  : "54%";

              if (p <= moveEnd) {
                const curveProgress = p / moveEnd;
                const pt = curve.getPointAtLength(curveProgress * pathLen);
                const xPct = (pt.x / 1000) * 100;
                const yPct = (pt.y / 600) * 100;
                gsap.set(cookieOrb, {
                  left: `${xPct}%`,
                  top: `${yPct}%`,
                  xPercent: -50,
                  yPercent: -50,
                  rotation: curveProgress * 260 - 12,
                  scale: 1 - curveProgress * 0.14,
                });
              } else {
                // Locked directly onto the saucer well center (p = 0.74 -> 1.00)
                gsap.set(cookieOrb, {
                  left: targetX,
                  top: targetY,
                  xPercent: -50,
                  yPercent: -50,
                  rotation: 248,
                  scale: 0.86,
                });
              }
            },
          },
        });

        // Subtle dashed stroke progression + fade out right as Finale reveals
        tl.to(curve, { strokeDashoffset: 0, duration: count * 0.74, ease: "none" }, 0);
        if (rampTrack) {
          tl.to([rampTrack, curve], { opacity: 0, duration: 0.35, ease: "power1.inOut" }, count - 1.55);
        }

        // Crossfade centered headers (0 .. count-1)
        headers.forEach((header, idx) => {
          const startAt = idx;
          if (idx > 0) {
            tl.to(header, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, startAt);
          }
          if (idx < count - 1) {
            tl.to(header, { opacity: 0, y: -10, duration: 0.24, ease: "power2.in" }, startAt + 0.72);
          }
        });

        // Alternating ingredient props + golden crumb dot clusters (Flavour 01 -> 04)
        ingredients.forEach((item, idx) => {
          const startAt = idx;
          const rot = INGREDIENT_COORDS[idx]?.rot ?? 0;
          const exitX = idx % 2 === 0 ? -36 : 36;
          const cluster = crumbClusters[idx];

          if (idx > 0) {
            tl.fromTo(
              item,
              { opacity: 0, y: 20, scale: 0.9, rotation: -rot },
              { opacity: 1, y: 0, scale: 1, rotation: rot, duration: 0.32, ease: "power2.out" },
              startAt
            );
          }
          if (cluster) {
            tl.to(cluster, { opacity: 0.92, scale: 1, duration: 0.28, ease: "power2.out" }, startAt + 0.06);
          }

          tl.to(
            item,
            { opacity: 0, x: exitX, y: -16, scale: 0.92, duration: 0.25, ease: "power2.in" },
            startAt + 0.7
          );
          if (cluster) {
            tl.to(cluster, { opacity: 0, scale: 0.8, duration: 0.24, ease: "power2.in" }, startAt + 0.7);
          }
        });

        // Finale: Tea Plate Left + "Made for the UAE." Right (begins right as cookie approaches plate)
        const finaleStart = count - 1.55;
        if (finaleWrap) {
          tl.to(
            finaleWrap,
            { opacity: 1, duration: 0.42, ease: "power2.out" },
            finaleStart
          );
        }
        if (finaleHead) {
          tl.to(
            finaleHead,
            { opacity: 1, x: 0, duration: 0.42, ease: "power3.out" },
            finaleStart + 0.06
          );
        }
        // Hold seated on the plate through the final 26% of #cookie-journey scroll
        tl.to({}, { duration: 1.05 }, count - 1.05);
      });

      return () => {
        mm.revert();
      };
    },
    { scope: trackRef, dependencies: [reducedMotion, blocks] }
  );

  const ingredientBlocks = blocks.slice(0, 4);

  return (
    <>
      {/* Desktop Sticky Interactive Cookie Journey matching pandurworld.com #cookie-journey */}
      {!reducedMotion ? (
        <section
          id="cookie-journey"
          ref={trackRef}
          aria-label="Pandur Interactive Cookie Journey"
          className="relative hidden bg-[#F4E7D3] text-espresso lg:block lg:h-[450vh]"
        >
          <div className="sticky top-0 isolate flex h-screen w-full flex-col justify-between overflow-hidden">
            {/* Full-bleed illustrated ingredient field backdrop */}
            <div className="pointer-events-none absolute inset-0 select-none overflow-hidden bg-[#F4E7D3]">
              <Image
                src={backgroundImage}
                alt={backgroundImageAlt}
                fill
                sizes="100vw"
                loading="eager"
                className="pointer-events-none select-none object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 select-none"
                style={{ backgroundColor: "rgba(244, 231, 211, 0.46)" }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_65%_at_50%_40%,rgba(255,255,255,0.25),transparent_75%)]"
              />
            </div>

            {/* Dashed Multi-flavour Gradient Curve matching pandurworld.com */}
            <svg
              ref={svgRef}
              aria-hidden="true"
              viewBox="0 0 1000 600"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full select-none"
            >
              <defs>
                <linearGradient id="rampStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#5E3720" stopOpacity="0.2" />
                  <stop offset="25%" stopColor="#7A4718" stopOpacity="0.32" />
                  <stop offset="50%" stopColor="#4A6B2E" stopOpacity="0.28" />
                  <stop offset="75%" stopColor="#C5221F" stopOpacity="0.26" />
                  <stop offset="100%" stopColor="#221F1F" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <path
                ref={rampTrackRef}
                d="M 150 220 C 260 380, 400 380, 520 310 C 650 235, 760 350, 620 265 C 510 200, 420 250, 360 324"
                fill="none"
                stroke="url(#rampStroke)"
                strokeWidth="3"
                strokeDasharray="6 8"
              />
              <path
                ref={curvePathRef}
                d="M 150 220 C 260 380, 400 380, 520 310 C 650 235, 760 350, 620 265 C 510 200, 420 250, 360 324"
                fill="none"
                stroke="url(#rampStroke)"
                strokeWidth="2.5"
                strokeDasharray="4 6"
              />
            </svg>

            {/* Stage Canvas */}
            <div ref={stageRef} className="relative z-20 flex-1 select-none">
              {/* Top-centered stage captions */}
              {blocks.map((block) => (
                <div
                  key={`header-${block.id}`}
                  data-journey-header
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-col items-center p-6 pt-24 text-center md:pt-28 lg:pt-32"
                >
                  <div className="mx-auto max-w-lg">
                    <span className="mb-1 block text-xs font-black uppercase tracking-[0.24em] text-caramel drop-shadow-xs">
                      {block.stepLabel}
                    </span>
                    <h3 className="font-display text-3xl font-black tracking-tight text-espresso drop-shadow-xs xl:text-4xl">
                      {block.title}
                    </h3>
                    <p className="mx-auto mt-1.5 max-w-md text-sm font-medium leading-relaxed text-espresso/85">
                      {block.description}
                    </p>
                  </div>
                </div>
              ))}

              {/* Floating alternating ingredient dioramas */}
              {ingredientBlocks.map((block, idx) => {
                const coord = INGREDIENT_COORDS[idx] ?? INGREDIENT_COORDS[0];
                return (
                  <div
                    key={`ing-${block.id}`}
                    data-journey-ingredient
                    className="pointer-events-none absolute z-20 w-[20vw] max-w-[280px] -translate-x-1/2 -translate-y-1/2 will-change-transform"
                    style={{ left: coord.left, top: coord.top }}
                  >
                    <div className="relative aspect-[3/2] w-full overflow-hidden drop-shadow-[0_12px_24px_rgba(58,35,24,0.14)]">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[2px] md:h-28 md:w-28"
                        style={{ backgroundColor: coord.halo }}
                      />
                      <Image
                        src={block.image}
                        alt={block.imageAlt}
                        width={768}
                        height={512}
                        loading="eager"
                        onLoad={() => ScrollTrigger.refresh()}
                        className="relative h-full w-full object-contain"
                      />
                    </div>
                  </div>
                );
              })}

              {/* Golden Crumb Scatter Dots */}
              <div
                ref={crumbsWrapRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[22]"
              >
                {INGREDIENT_COORDS.map((pos, cIdx) => (
                  <div
                    key={`crumb-cluster-${cIdx}`}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: pos.crumbLeft, top: pos.crumbTop }}
                  >
                    <span className="absolute -left-5 -top-3 h-1.5 w-1.5 rounded-full bg-[#D49847] shadow-xs" />
                    <span className="absolute left-3 -top-1 h-1 w-1 rounded-full bg-[#D49847] shadow-xs" />
                    <span className="absolute -left-2 top-4 h-1.5 w-1.5 rounded-full bg-[#D49847] shadow-xs" />
                    <span className="absolute left-6 top-3 h-1 w-1 rounded-full bg-[#D49847] shadow-xs" />
                  </div>
                ))}
              </div>

              {/* Tea Plate Finale (Left saucer centered at 36%, 54% via GSAP xPercent/yPercent) */}
              <div
                ref={finaleWrapRef}
                className="pointer-events-none absolute left-[36%] top-[54%] z-20 w-[36vw] max-w-[520px] select-none opacity-0"
              >
                <div className="relative aspect-[3/2] w-full drop-shadow-[0_16px_32px_rgba(58,35,24,0.16)]">
                  <Image
                    src={finaleImage}
                    alt={finaleImageAlt}
                    width={1536}
                    height={1024}
                    loading="eager"
                    className="h-full w-full object-contain"
                  />
                  {/* Exact geometric center of the white saucer inside tea-plate-empty.webp */}
                  <div
                    ref={plateCenterRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: "37.1%", top: "52.0%" }}
                  />
                </div>
              </div>

              <div
                ref={finaleHeadingRef}
                className="pointer-events-none absolute right-10 top-1/2 z-20 max-w-md -translate-y-1/2 text-right lg:right-16"
              >
                <span className="mb-1.5 block text-xs font-black uppercase tracking-[0.24em] text-caramel">
                  {eyebrow}
                </span>
                <h2 className="font-display text-4xl font-black tracking-tight text-espresso xl:text-5xl">
                  {finaleTopRightHeading}
                </h2>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-espresso/80">
                  {subheading}
                </p>
              </div>

              {/* Local Sticky Journey Cookie that rolls along the ramp and lands centered inside the saucer */}
              <div
                ref={cookieOrbRef}
                aria-hidden="true"
                className="pointer-events-none absolute z-30 w-24 select-none will-change-transform sm:w-28 md:w-36 lg:w-[min(12vw,168px)]"
                style={{ left: "16%", top: "36%" }}
              >
                <div className="pointer-events-none absolute -bottom-3 left-1/2 h-4 w-28 -translate-x-1/2 rounded-full bg-espresso/30 blur-md" />
                <Image
                  src="/products/gcc-cookie.webp"
                  alt=""
                  width={480}
                  height={480}
                  loading="eager"
                  className="relative h-auto w-full object-contain drop-shadow-[0_14px_26px_rgba(58,35,24,0.28)]"
                />
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Mobile / Tablet & Reduced-Motion non-pinned layout */}
      <section
        className={`relative overflow-hidden bg-[#F4E7D3] py-20 text-espresso sm:py-24 ${
          reducedMotion ? "block" : "lg:hidden"
        }`}
      >
        <Container className="relative z-10">
          <SectionHeading eyebrow={eyebrow} title={heading} subtitle={subheading} />

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {blocks.map((block) => (
              <Reveal key={`m-s2-${block.id}`}>
                <article className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-espresso/12 bg-cream shadow-soft">
                  <div
                    className="aspect-[4/3] w-full p-4"
                    style={{ backgroundColor: block.accentColor }}
                  >
                    <Image
                      src={block.image}
                      alt={block.imageAlt}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="h-full w-full rounded-xl object-contain"
                    />
                  </div>
                  <div className="flex-1 p-6">
                    <span className="text-eyebrow text-[#9A1B19]">
                      {block.stepLabel}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-black text-espresso">
                      {block.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-espresso/80">
                      {block.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
