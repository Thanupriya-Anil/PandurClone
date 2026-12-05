"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Parallax } from "@/components/motion/Parallax";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

interface HeroSectionProps {
  eyebrow: string;
  headline: string;
  supportingLines: readonly string[];
  primaryCta: { readonly label: string; readonly href: string };
  secondaryCta: { readonly label: string; readonly href: string };
  image: string;
  imageAlt: string;
  badge: string;
}

export function HeroSection({
  eyebrow,
  headline,
  supportingLines,
  primaryCta,
  secondaryCta,
  image,
  imageAlt,
  badge,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const linesRef = useRef<HTMLDivElement | null>(null);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);
  const bounceIconRef = useRef<HTMLSpanElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) {
        return;
      }

      const linesContainer = linesRef.current;
      if (linesContainer) {
        const lineEls = Array.from(
          linesContainer.querySelectorAll<HTMLElement>("[data-hero-line]")
        );
        if (lineEls.length > 1) {
          gsap.set(lineEls, { opacity: 0, y: 12 });
          gsap.set(lineEls[0], { opacity: 1, y: 0 });

          const tl = gsap.timeline({ repeat: -1 });
          lineEls.forEach((line, index) => {
            const nextLine = lineEls[(index + 1) % lineEls.length];
            tl.to(line, { opacity: 1, y: 0, duration: 0.01 })
              .to({}, { duration: 2.5 })
              .to(line, {
                opacity: 0,
                y: -10,
                duration: 0.45,
                ease: "power2.in",
              })
              .fromTo(
                nextLine,
                { opacity: 0, y: 12 },
                { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
                ">-0.15"
              );
          });
        }
      }

      if (bounceIconRef.current) {
        gsap.to(bounceIconRef.current, {
          y: 6,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (scrollCueRef.current && heroRef.current) {
        gsap.to(scrollCueRef.current, {
          opacity: 0,
          y: 10,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "+=160",
            scrub: true,
          },
        });
      }
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-espresso text-cream"
    >
      <Parallax speed={0.22} className="pointer-events-none absolute inset-0 scale-110">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </Parallax>

      <div
        className="absolute inset-0 bg-gradient-to-r from-espresso/92 via-espresso/80 to-espresso/45"
        aria-hidden="true"
      />

      <Container className="relative z-10 py-16 sm:py-24">
        <div className="max-w-2xl">
          <Reveal y={16} delay={0.05}>
            <span className="inline-flex items-center rounded-full border border-golden/40 bg-espresso/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-golden backdrop-blur-xs">
              {eyebrow}
            </span>
          </Reveal>

          <SplitHeading
            text={headline}
            as="h1"
            immediate
            delay={0.12}
            className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-cream sm:text-6xl lg:text-7xl"
          />

          <div
            ref={linesRef}
            className={`mt-6 text-base leading-relaxed text-cream/90 sm:text-lg ${
              reducedMotion ? "space-y-2.5" : "grid min-h-[4.5rem] items-center sm:min-h-[3.75rem]"
            }`}
          >
            {supportingLines.map((line, index) => (
              <p
                key={line}
                data-hero-line
                className={
                  reducedMotion
                    ? ""
                    : `col-start-1 row-start-1 ${index === 0 ? "opacity-100" : "opacity-0"}`
                }
              >
                {line}
              </p>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Button href={primaryCta.href} size="lg">
                {primaryCta.label}
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button href={secondaryCta.href} variant="secondary" size="lg">
                {secondaryCta.label}
              </Button>
            </MagneticButton>
          </div>

          <p className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-coconut/85">
            <span className="h-2 w-2 rounded-full bg-golden" aria-hidden="true" />
            <span>{badge}</span>
          </p>
        </div>
      </Container>

      <div
        ref={scrollCueRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-coconut/80 sm:flex"
      >
        <span>Scroll to explore</span>
        <span ref={bounceIconRef} className="inline-flex">
          <ArrowDown className="h-4 w-4 text-golden" />
        </span>
      </div>
    </section>
  );
}
