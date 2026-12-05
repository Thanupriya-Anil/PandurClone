"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { IngredientStoryBlock } from "@/data/content";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { gsap, ScrollTrigger, useGSAP, useReducedMotion } from "@/lib/gsap";

interface IngredientJourneySectionProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  blocks: readonly IngredientStoryBlock[];
}

function mixHexWithCream(hex: string, weight = 0.48): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) {
    return "#FBF5EC";
  }
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);

  const creamR = 251;
  const creamG = 245;
  const creamB = 236;

  const mixedR = Math.round(creamR * (1 - weight) + r * weight);
  const mixedG = Math.round(creamG * (1 - weight) + g * weight);
  const mixedB = Math.round(creamB * (1 - weight) + b * weight);

  return `rgb(${mixedR}, ${mixedG}, ${mixedB})`;
}

export function IngredientJourneySection({
  eyebrow,
  heading,
  subheading,
  blocks,
}: IngredientJourneySectionProps) {
  const desktopSectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [activeBlock, setActiveBlock] = useState(0);

  useGSAP(
    () => {
      const section = desktopSectionRef.current;
      const stage = stageRef.current;

      if (!section || !stage || reducedMotion || blocks.length === 0) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const slides = Array.from(
          stage.querySelectorAll<HTMLElement>("[data-journey-slide]")
        );
        if (slides.length === 0) {
          return;
        }

        const count = slides.length;
        const scrollDistance = count * 400;

        slides.forEach((slide, idx) => {
          const img = slide.querySelector<HTMLElement>("[data-journey-img]");
          const copy = slide.querySelector<HTMLElement>("[data-journey-copy]");
          if (idx === 0) {
            gsap.set(slide, { opacity: 1 });
            if (img) gsap.set(img, { y: 0, scale: 1, opacity: 1 });
            if (copy) gsap.set(copy, { y: 0, opacity: 1 });
          } else {
            gsap.set(slide, { opacity: 0 });
            if (img) gsap.set(img, { y: 200, scale: 0.8, opacity: 0 });
            if (copy) gsap.set(copy, { y: 60, opacity: 0 });
          }
        });

        gsap.set(section, {
          backgroundColor: mixHexWithCream(blocks[0].accentColor, 0.45),
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: `+=${scrollDistance}`,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const index = Math.min(
                count - 1,
                Math.floor(self.progress * count)
              );
              setActiveBlock(index);
            },
          },
        });

        slides.forEach((slide, idx) => {
          const img = slide.querySelector<HTMLElement>("[data-journey-img]");
          const copy = slide.querySelector<HTMLElement>("[data-journey-copy]");
          const startAt = idx;

          if (idx > 0) {
            tl.to(
              section,
              {
                backgroundColor: mixHexWithCream(blocks[idx].accentColor, 0.48),
                duration: 0.45,
                ease: "none",
              },
              startAt
            );

            tl.set(slide, { opacity: 1 }, startAt);

            if (img) {
              tl.fromTo(
                img,
                { y: 200, scale: 0.8, opacity: 0 },
                { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" },
                startAt
              );
            }
            if (copy) {
              tl.fromTo(
                copy,
                { y: 70, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.38, ease: "power2.out" },
                startAt + 0.04
              );
            }
          }

          // Hold phase, then exit before next slide (except final slide)
          if (idx < count - 1) {
            const exitAt = startAt + 0.65;
            if (img) {
              tl.to(
                img,
                { y: -100, opacity: 0, duration: 0.3, ease: "power2.in" },
                exitAt
              );
            }
            if (copy) {
              tl.to(
                copy,
                { y: -60, opacity: 0, duration: 0.28, ease: "power2.in" },
                exitAt
              );
            }
            tl.set(slide, { opacity: 0 }, exitAt + 0.32);
          } else {
            // Brief final hold on block 05
            tl.to({}, { duration: 0.4 }, startAt + 0.55);
          }
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: desktopSectionRef, dependencies: [reducedMotion, blocks] }
  );

  return (
    <>
      {/* Desktop pinned scroll sequence (when !reducedMotion) */}
      {!reducedMotion ? (
        <section
          ref={desktopSectionRef}
          className="hidden min-h-screen flex-col justify-center overflow-hidden bg-cream py-16 lg:flex"
        >
          <Container>
            <SectionHeading
              eyebrow={eyebrow}
              title={heading}
              subtitle={subheading}
            />

            <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
              <div
                ref={stageRef}
                className="relative grid min-h-[380px] items-center lg:col-span-11"
              >
                {blocks.map((block) => (
                  <article
                    key={block.id}
                    data-journey-slide
                    className="col-start-1 row-start-1 grid items-center gap-8 rounded-2xl border border-espresso/12 bg-cream/90 p-8 shadow-card lg:grid-cols-12"
                  >
                    <div
                      data-journey-img
                      className="overflow-hidden rounded-2xl p-4 lg:col-span-5"
                      style={{ backgroundColor: block.accentColor }}
                    >
                      <Image
                        src={block.image}
                        alt={block.imageAlt}
                        width={800}
                        height={600}
                        loading="eager"
                        onLoad={() => ScrollTrigger.refresh()}
                        className="h-auto w-full rounded-xl object-cover"
                      />
                    </div>

                    <div data-journey-copy className="lg:col-span-7">
                      <span
                        className="inline-block rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-espresso"
                        style={{ backgroundColor: block.accentColor }}
                      >
                        {block.tag}
                      </span>
                      <h3 className="mt-4 font-display text-3xl font-semibold text-espresso">
                        {block.title}
                      </h3>
                      <p className="mt-3 text-lg leading-relaxed text-espresso/85">
                        {block.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              {/* Vertical progress indicator (01 - 05) */}
              <div
                aria-label="Ingredient journey progress"
                className="flex flex-col items-center justify-center gap-3 lg:col-span-1"
              >
                {blocks.map((block, index) => {
                  const isActive = index === activeBlock;
                  return (
                    <div
                      key={`progress-${block.id}`}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full font-display text-xs font-bold transition-all duration-300 ${
                          isActive
                            ? "scale-110 bg-caramel text-cream shadow-soft"
                            : "border border-espresso/20 bg-cream/80 text-espresso/65"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {/* Mobile / Tablet (and reduced-motion fallback) stacked layout */}
      <section
        className={`bg-cream py-20 sm:py-24 ${reducedMotion ? "block" : "lg:hidden"}`}
      >
        <Container>
          <SectionHeading
            eyebrow={eyebrow}
            title={heading}
            subtitle={subheading}
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {blocks.map((block) => (
              <Reveal key={block.id}>
                <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-espresso/10 bg-white/80 shadow-soft">
                  <div
                    className="aspect-[4/3] w-full p-3"
                    style={{ backgroundColor: block.accentColor }}
                  >
                    <Image
                      src={block.image}
                      alt={block.imageAlt}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="h-full w-full rounded-xl object-cover"
                    />
                  </div>
                  <div className="flex-1 p-6">
                    <span
                      className="inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-espresso"
                      style={{ backgroundColor: block.accentColor }}
                    >
                      {block.tag}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-espresso">
                      {block.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-espresso/80">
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
