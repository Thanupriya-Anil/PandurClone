"use client";

import { useRef } from "react";
import Image from "next/image";
import { Container } from "@/components/Container";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

interface VisionSectionProps {
  eyebrow: string;
  heading: string;
  description: string;
  cookieImage: string;
}

export function VisionSection({
  eyebrow,
  heading,
  description,
  cookieImage,
}: VisionSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const outerRingRef = useRef<HTMLDivElement | null>(null);
  const bigCookieRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const cookieEl = bigCookieRef.current;
      const outerRing = outerRingRef.current;
      const sectionEl = sectionRef.current;
      if (!cookieEl || !outerRing || !sectionEl || reducedMotion) {
        return;
      }

      gsap.fromTo(
        cookieEl,
        { scale: 0.65, rotation: -16, opacity: 0.35 },
        {
          scale: 1,
          rotation: 0,
          opacity: 0.94,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 80%",
            end: "center center",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        outerRing,
        { scale: 0.55, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 80%",
            end: "center center",
            scrub: 1,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[65svh] items-center justify-center overflow-hidden bg-espresso px-4 py-24 text-cream sm:px-6 md:min-h-[75svh] md:py-36"
    >
      {/* Concentric circular rings */}
      <div
        ref={outerRingRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[55vmin] w-[55vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cream/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[34vmin] w-[34vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cream/20"
      />

      {/* Centered large scaling GCC cookie */}
      <div
        ref={bigCookieRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 w-[min(72vw,460px)] -translate-x-1/2 -translate-y-1/2 select-none opacity-90"
      >
        <Image
          src={cookieImage}
          alt=""
          width={800}
          height={800}
          loading="lazy"
          className="h-auto w-full object-contain drop-shadow-[0_20px_50px_rgba(215,150,60,0.38)] drop-shadow-[0_10px_24px_rgba(0,0,0,0.5)]"
        />
      </div>

      <Container className="relative z-10 max-w-2xl text-center">
        <Reveal
          as="span"
          y={16}
          className="mb-3 block text-xs font-bold uppercase tracking-[0.28em] text-dough drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] md:text-sm"
        >
          {eyebrow}
        </Reveal>

        <SplitHeading
          text={heading}
          as="h2"
          className="font-display text-4xl font-black leading-tight tracking-tight text-cream drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)] sm:text-5xl md:text-6xl"
        />

        <Reveal
          as="p"
          delay={0.14}
          className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-dough/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-lg"
        >
          {description}
        </Reveal>

        <Reveal delay={0.22} className="mt-8 flex justify-center">
          <MagneticButton>
            <WhatsAppButton variant="light" />
          </MagneticButton>
        </Reveal>
      </Container>
    </section>
  );
}
