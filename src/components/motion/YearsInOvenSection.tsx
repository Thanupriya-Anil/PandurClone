"use client";

import { useRef } from "react";
import Image from "next/image";
import { Container } from "@/components/Container";
import { CountUp } from "@/components/motion/CountUp";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";
import { getElementViewportCenter, setCookiePose } from "@/lib/cookieTravellerStore";

interface YearsInOvenSectionProps {
  pinLength: number;
  rejectPrefix: string;
  rejectNumbers: readonly string[];
  pinNumber: number;
  pinLabel: string;
  supportingLine: string;
  cookieImage: string;
  cookieAlt: string;
}

export function YearsInOvenSection({
  pinLength,
  rejectPrefix,
  rejectNumbers,
  pinNumber,
  pinLabel,
  supportingLine,
  cookieImage,
  cookieAlt,
}: YearsInOvenSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const rejectWrapRef = useRef<HTMLDivElement | null>(null);
  const final45WrapRef = useRef<HTMLDivElement | null>(null);
  const scrubNumberRef = useRef<HTMLSpanElement | null>(null);
  const labelRef = useRef<HTMLParagraphElement | null>(null);
  const supportRef = useRef<HTMLParagraphElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;
      const anchor = anchorRef.current;
      const rejectWrap = rejectWrapRef.current;
      const final45 = final45WrapRef.current;
      const scrubNum = scrubNumberRef.current;
      const labelEl = labelRef.current;
      const supportEl = supportRef.current;

      if (
        !section ||
        !anchor ||
        !rejectWrap ||
        !final45 ||
        !scrubNum ||
        !labelEl ||
        !supportEl ||
        reducedMotion
      ) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const rejectItems = Array.from(
          rejectWrap.querySelectorAll<HTMLElement>("[data-reject-item]")
        );

        gsap.set(rejectItems, { opacity: 0, y: 18 });
        gsap.set(final45, { scale: 0.55, opacity: 0 });
        gsap.set([labelEl, supportEl], { opacity: 0, y: 16 });
        scrubNum.textContent = "0";

        const countObj = { value: 0 };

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
              const center = getElementViewportCenter(anchor);
              setCookiePose({
                x: center.x,
                y: center.y,
                scale: 1.05 + self.progress * 0.32,
                rotation: self.progress * 45,
                opacity: 1,
              });
            },
          },
        });

        // "Not 10", "Not 20", "Not 30" appear & fade one by one
        rejectItems.forEach((item, idx) => {
          const at = idx * 0.16;
          tl.to(item, { opacity: 1, y: 0, duration: 0.08, ease: "power2.out" }, at).to(
            item,
            { opacity: 0, y: -12, duration: 0.07, ease: "power2.in" },
            at + 0.1
          );
        });

        // Big 45 scale-in + scrubbed count + label
        tl.to(
          final45,
          { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.4)" },
          0.48
        )
          .to(
            countObj,
            {
              value: pinNumber,
              duration: 0.35,
              ease: "none",
              onUpdate: () => {
                scrubNum.textContent = `${Math.round(countObj.value)}`;
              },
            },
            0.48
          )
          .to(
            [labelEl, supportEl],
            { opacity: 1, y: 0, stagger: 0.08, duration: 0.25, ease: "power2.out" },
            0.72
          );
      });

      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion, pinLength, pinNumber] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cream py-20 sm:py-24"
    >
      <Container className="relative z-10 text-center">
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          {/* Centered cookie spot + soft radial glow */}
          <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(233,180,76,0.42) 0%, rgba(251,245,236,0) 70%)",
              }}
            />

            {/* Desktop traveller anchor */}
            <div
              ref={anchorRef}
              data-cookie-anchor="scene-3"
              aria-hidden="true"
              className="hidden h-28 w-28 lg:block"
            />

            {/* Mobile / reduced-motion static cookie */}
            <div
              className={`h-32 w-32 ${
                reducedMotion ? "block" : "lg:hidden"
              }`}
            >
              <Image
                src={cookieImage}
                alt={cookieAlt}
                width={160}
                height={160}
                loading="lazy"
                className="h-full w-full rounded-full object-contain drop-shadow-xl"
              />
            </div>
          </div>

          {/* Desktop scrubbed Not 10 / Not 20 / Not 30 -> 45 */}
          <div className={`mt-6 ${reducedMotion ? "hidden" : "hidden lg:block"}`}>
            <div
              ref={rejectWrapRef}
              className="relative grid h-12 place-items-center"
            >
              {rejectNumbers.map((num) => (
                <p
                  key={num}
                  data-reject-item
                  className="col-start-1 row-start-1 font-display text-3xl font-bold text-[#9A3107]"
                >
                  {rejectPrefix} {num}
                </p>
              ))}
            </div>

            <div ref={final45WrapRef} className="mt-2">
              <p className="font-display text-8xl font-bold leading-none tracking-tight text-caramel xl:text-9xl">
                <span ref={scrubNumberRef}>{pinNumber}</span>
              </p>
            </div>

            <p
              ref={labelRef}
              className="mt-4 font-display text-3xl font-semibold text-espresso sm:text-4xl"
            >
              {pinLabel}
            </p>
            <p
              ref={supportRef}
              className="mt-3 text-base leading-relaxed text-espresso/80 sm:text-lg"
            >
              {supportingLine}
            </p>
          </div>

          {/* Mobile / Tablet & Reduced-Motion non-pinned fallback */}
          <div className={`mt-6 ${reducedMotion ? "block" : "lg:hidden"}`}>
            <p className="font-display text-7xl font-bold leading-none tracking-tight text-caramel sm:text-8xl">
              <CountUp target={pinNumber} />
            </p>
            <p className="mt-3 font-display text-2xl font-semibold text-espresso sm:text-3xl">
              {pinLabel}
            </p>
            <p className="mt-3 text-base leading-relaxed text-espresso/80">
              {supportingLine}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
