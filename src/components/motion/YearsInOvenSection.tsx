"use client";

import { useRef } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { CountUp } from "@/components/motion/CountUp";
import { FloatingCookies } from "@/components/motion/FloatingCookies";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

interface YearsInOvenSectionProps {
  eyebrow: string;
  heading: string;
  pinNumber: number;
  pinLabel: string;
  pinSupport: string;
  paragraphs: readonly string[];
  highlights: readonly string[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  floatingImages: readonly string[];
}

export function YearsInOvenSection({
  eyebrow,
  heading,
  pinNumber,
  pinLabel,
  pinSupport,
  paragraphs,
  highlights,
  ctaLabel,
  ctaHref,
  image,
  imageAlt,
  floatingImages,
}: YearsInOvenSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopCounterRef = useRef<HTMLSpanElement | null>(null);
  const desktopLabelRef = useRef<HTMLParagraphElement | null>(null);
  const desktopSupportRef = useRef<HTMLParagraphElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;
      const counterEl = desktopCounterRef.current;
      const labelEl = desktopLabelRef.current;
      const supportEl = desktopSupportRef.current;

      if (!section || !counterEl || !labelEl || !supportEl || reducedMotion) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const counterObj = { value: 0 };
        counterEl.textContent = "0";
        gsap.set([labelEl, supportEl], { opacity: 0, y: 18 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=600",
            pin: true,
            pinSpacing: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          counterObj,
          {
            value: pinNumber,
            duration: 0.75,
            ease: "none",
            onUpdate: () => {
              counterEl.textContent = `${Math.round(counterObj.value)}`;
            },
          },
          0
        )
          .to(
            labelEl,
            {
              opacity: 1,
              y: 0,
              duration: 0.25,
              ease: "power2.out",
            },
            0.55
          )
          .to(
            supportEl,
            {
              opacity: 1,
              y: 0,
              duration: 0.25,
              ease: "power2.out",
            },
            0.7
          );
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion, pinNumber] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-coconut/45 py-20 sm:py-24"
    >
      <FloatingCookies images={floatingImages} count={8} dropIn seed={1979} />

      <Container className="relative z-10">
        {/* Desktop pinned hero counter + editorial split */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-espresso/12 bg-cream/92 p-6 shadow-card backdrop-blur-xs sm:p-8">
              {/* Desktop scrub counter */}
              <div className="hidden lg:block">
                <p className="font-display text-7xl font-bold leading-none tracking-tight text-caramel xl:text-8xl">
                  <span ref={desktopCounterRef}>{pinNumber}</span>
                  <span>+</span>
                </p>
                <p
                  ref={desktopLabelRef}
                  className="mt-3 font-display text-2xl font-semibold text-espresso"
                >
                  {pinLabel}
                </p>
                <p
                  ref={desktopSupportRef}
                  className="mt-2 text-sm leading-relaxed text-espresso/80"
                >
                  {pinSupport}
                </p>
              </div>

              {/* Mobile / tablet normal CountUp */}
              <div className="lg:hidden">
                <p className="font-display text-6xl font-bold leading-none tracking-tight text-caramel sm:text-7xl">
                  <CountUp target={pinNumber} suffix="+" />
                </p>
                <p className="mt-3 font-display text-xl font-semibold text-espresso sm:text-2xl">
                  {pinLabel}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-espresso/80">
                  {pinSupport}
                </p>
              </div>
            </div>

            <Reveal>
              <div className="overflow-hidden rounded-2xl border border-espresso/10 bg-espresso shadow-card">
                <Image
                  src={image}
                  alt={imageAlt}
                  width={900}
                  height={650}
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <SectionHeading eyebrow={eyebrow} title={heading} />

            <Reveal
              delay={0.1}
              className="mt-5 space-y-4 text-base leading-relaxed text-espresso/85"
            >
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            <StaggerReveal className="mt-6 space-y-2.5">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-espresso sm:text-base"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-caramel"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </StaggerReveal>

            <Reveal delay={0.2} className="mt-8">
              <Button href={ctaHref} variant="outline">
                {ctaLabel}
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
