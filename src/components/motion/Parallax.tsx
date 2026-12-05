"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

interface ParallaxProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function Parallax({
  children,
  speed = 0.25,
  className = "",
}: ParallaxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const clampedSpeed = Math.max(-1, Math.min(1, speed));

  useGSAP(
    () => {
      const container = containerRef.current;
      const target = targetRef.current;
      if (!container || !target || reducedMotion || clampedSpeed === 0) {
        return;
      }

      const offset = clampedSpeed * 80;

      gsap.fromTo(
        target,
        { y: -offset },
        {
          y: offset,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: containerRef, dependencies: [reducedMotion, clampedSpeed] }
  );

  return (
    <div ref={containerRef} className={className}>
      <div ref={targetRef} className="h-full w-full">
        {children}
      </div>
    </div>
  );
}
