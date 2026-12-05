"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function MagneticButton({
  children,
  strength = 20,
  className = "",
}: MagneticButtonProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const el = wrapperRef.current;
      if (!el || reducedMotion || typeof window === "undefined") {
        return;
      }

      const isFinePointer =
        window.matchMedia("(pointer: fine)").matches &&
        !window.matchMedia("(hover: none)").matches;

      if (!isFinePointer) {
        return;
      }

      const xTo = gsap.quickTo(el, "x", {
        duration: 0.35,
        ease: "power3.out",
      });
      const yTo = gsap.quickTo(el, "y", {
        duration: 0.35,
        ease: "power3.out",
      });

      const handleMouseMove = (event: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        xTo(Math.max(-1, Math.min(1, relX)) * strength);
        yTo(Math.max(-1, Math.min(1, relY)) * strength);
      };

      const handleMouseLeave = () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.65,
          ease: "elastic.out(1, 0.4)",
        });
      };

      el.addEventListener("mousemove", handleMouseMove);
      el.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        el.removeEventListener("mousemove", handleMouseMove);
        el.removeEventListener("mouseleave", handleMouseLeave);
      };
    },
    { scope: wrapperRef, dependencies: [reducedMotion, strength] }
  );

  return (
    <div ref={wrapperRef} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}
