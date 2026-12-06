"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (reducedMotion || done) {
      document.documentElement.style.overflow = "";
      return;
    }

    document.documentElement.style.overflow = "hidden";
    const fallbackTimer = window.setTimeout(() => {
      document.documentElement.style.overflow = "";
      window.dispatchEvent(new Event("gc:preloader-complete"));
      setDone(true);
    }, 2600);

    return () => {
      window.clearTimeout(fallbackTimer);
      document.documentElement.style.overflow = "";
    };
  }, [reducedMotion, done]);

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      const pathEl = pathRef.current;
      const counterEl = counterRef.current;

      if (reducedMotion || done || !overlay || !pathEl || !counterEl) {
        return;
      }

      const progress = { value: 0 };
      const totalLen = pathEl.getTotalLength() || 520;

      gsap.set(pathEl, {
        strokeDasharray: totalLen,
        strokeDashoffset: totalLen,
      });

      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.style.overflow = "";
          window.dispatchEvent(new Event("gc:preloader-complete"));
          setDone(true);
        },
      });

      tl.fromTo(
        counterEl,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" },
        0
      )
        .to(
          pathEl,
          {
            strokeDashoffset: 0,
            duration: 1.45,
            ease: "power2.inOut",
          },
          0.02
        )
        .to(
          progress,
          {
            value: 100,
            duration: 1.45,
            ease: "power2.inOut",
            onUpdate: () => {
              counterEl.textContent = String(Math.round(progress.value));
            },
          },
          0.02
        )
        .to(
          overlay,
          {
            yPercent: -100,
            duration: 0.72,
            ease: "power4.inOut",
          },
          1.55
        );
    },
    { scope: overlayRef, dependencies: [reducedMotion] }
  );

  if (reducedMotion || done) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-cream text-espresso"
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        className="h-32 w-32 text-espresso md:h-44 md:w-44"
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d="M 125.34 22.01 A 82 82 0 1 1 25.68 65.35 Q 54.77 70.29 42.36 48.82 Q 56.69 48.57 59.38 34.49 Q 78.42 50.37 79.79 25.62 Q 91.92 33.25 101.88 22.94 Q 109.12 46.65 125.34 22.01"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="600"
          strokeDashoffset="600"
        />
      </svg>
      <span
        ref={counterRef}
        className="mt-8 font-display text-2xl tabular-nums text-espresso/70"
      >
        0
      </span>
    </div>
  );
}
