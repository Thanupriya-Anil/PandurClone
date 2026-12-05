"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

export default function Template({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el || reducedMotion) {
        return;
      }

      gsap.fromTo(
        el,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );

  return <div ref={containerRef}>{children}</div>;
}
