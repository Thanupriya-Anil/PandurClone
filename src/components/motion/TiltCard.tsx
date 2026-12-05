"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

interface TiltCardProps {
  children: ReactNode;
  maxTilt?: number;
  className?: string;
}

export function TiltCard({
  children,
  maxTilt = 6,
  className = "",
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const el = cardRef.current;
      if (!el || reducedMotion || typeof window === "undefined") {
        return;
      }

      const isFinePointer =
        window.matchMedia("(pointer: fine)").matches &&
        !window.matchMedia("(hover: none)").matches;

      if (!isFinePointer) {
        return;
      }

      gsap.set(el, { transformPerspective: 900 });

      const rxTo = gsap.quickTo(el, "rotationX", {
        duration: 0.35,
        ease: "power2.out",
      });
      const ryTo = gsap.quickTo(el, "rotationY", {
        duration: 0.35,
        ease: "power2.out",
      });

      const handleMouseMove = (event: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;

        rxTo(-py * maxTilt * 2);
        ryTo(px * maxTilt * 2);
      };

      const handleMouseLeave = () => {
        rxTo(0);
        ryTo(0);
      };

      el.addEventListener("mousemove", handleMouseMove);
      el.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        el.removeEventListener("mousemove", handleMouseMove);
        el.removeEventListener("mouseleave", handleMouseLeave);
      };
    },
    { scope: cardRef, dependencies: [reducedMotion, maxTilt] }
  );

  return (
    <div ref={cardRef} className={className}>
      {children}
    </div>
  );
}
