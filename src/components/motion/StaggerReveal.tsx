"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

interface StaggerRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  stagger?: number;
  className?: string;
}

export function StaggerReveal({
  children,
  delay = 0,
  y = 40,
  stagger = 0.12,
  className = "",
}: StaggerRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || reducedMotion) {
        return;
      }

      const targets = Array.from(container.children);
      if (targets.length === 0) {
        return;
      }

      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 0.8,
        delay,
        stagger,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: containerRef, dependencies: [reducedMotion, delay, y, stagger] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
