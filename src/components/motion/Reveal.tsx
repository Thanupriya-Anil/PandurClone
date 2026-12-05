"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

type RevealTag = "div" | "section" | "article" | "p" | "span";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  as?: RevealTag;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 40,
  as = "div",
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reducedMotion) {
        return;
      }

      gsap.from(el, {
        y,
        opacity: 0,
        duration: 0.8,
        delay,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: ref, dependencies: [reducedMotion, delay, y] }
  );

  const Tag = as;

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={className}
    >
      {children}
    </Tag>
  );
}
