"use client";

import { useRef } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

interface CountUpProps {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
}

export function CountUp({
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 2,
  immediate = false,
  className = "",
}: CountUpProps) {
  const valueRef = useRef<HTMLSpanElement | null>(null);
  const reducedMotion = useReducedMotion();

  const formattedFinal = `${prefix}${target.toFixed(decimals)}${suffix}`;

  useGSAP(
    () => {
      const el = valueRef.current;
      if (!el || reducedMotion) {
        return;
      }

      const counter = { value: 0 };
      el.textContent = `${prefix}${(0).toFixed(decimals)}${suffix}`;

      gsap.to(counter, {
        value: target,
        duration,
        ease: "power2.out",
        ...(immediate
          ? {}
          : {
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                once: true,
              },
            }),
        onUpdate: () => {
          el.textContent = `${prefix}${counter.value.toFixed(decimals)}${suffix}`;
        },
        onComplete: () => {
          el.textContent = formattedFinal;
        },
      });
    },
    {
      scope: valueRef,
      dependencies: [reducedMotion, target, prefix, suffix, decimals, duration, immediate],
    }
  );

  return (
    <span ref={valueRef} className={className} aria-label={formattedFinal}>
      {formattedFinal}
    </span>
  );
}
