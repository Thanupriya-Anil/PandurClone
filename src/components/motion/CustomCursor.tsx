"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useReducedMotion } from "@/lib/gsap";

type CursorMode = "default" | "interactive" | "view";

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") {
      return;
    }

    const mediaFine = window.matchMedia("(pointer: fine)");
    const mediaHover = window.matchMedia("(hover: hover)");
    const checkPointer = () => mediaFine.matches && mediaHover.matches;

    const frame = requestAnimationFrame(() => {
      setEnabled(checkPointer());
    });

    const handleChange = () => setEnabled(checkPointer());
    mediaFine.addEventListener("change", handleChange);
    mediaHover.addEventListener("change", handleChange);

    return () => {
      cancelAnimationFrame(frame);
      mediaFine.removeEventListener("change", handleChange);
      mediaHover.removeEventListener("change", handleChange);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled || reducedMotion) {
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) {
      return;
    }

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.14, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.14, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.36, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.36, ease: "power3.out" });

    let currentMode: CursorMode = "default";
    let visible = false;

    const applyMode = (mode: CursorMode) => {
      if (mode === currentMode) {
        return;
      }
      currentMode = mode;

      if (mode === "view") {
        gsap.to(ring, {
          width: 68,
          height: 68,
          backgroundColor: "#C2410C",
          borderColor: "#C2410C",
          duration: 0.25,
          ease: "power2.out",
        });
        gsap.to(dot, { scale: 0, duration: 0.2 });
        gsap.to(label, { opacity: 1, scale: 1, duration: 0.2 });
      } else if (mode === "interactive") {
        gsap.to(ring, {
          width: 52,
          height: 52,
          backgroundColor: "rgba(194, 65, 12, 0.1)",
          borderColor: "#C2410C",
          duration: 0.25,
          ease: "power2.out",
        });
        gsap.to(dot, { scale: 0.6, duration: 0.2 });
        gsap.to(label, { opacity: 0, scale: 0.75, duration: 0.15 });
      } else {
        gsap.to(ring, {
          width: 36,
          height: 36,
          backgroundColor: "transparent",
          borderColor: "rgba(43, 27, 18, 0.45)",
          duration: 0.25,
          ease: "power2.out",
        });
        gsap.to(dot, { scale: 1, duration: 0.2 });
        gsap.to(label, { opacity: 0, scale: 0.75, duration: 0.15 });
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
      }

      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);

      const target = event.target as HTMLElement | null;
      if (!target) {
        applyMode("default");
        return;
      }

      if (target.closest('[data-cursor="View"]')) {
        applyMode("view");
      } else if (
        target.closest('a, button, [role="button"], summary, input, textarea')
      ) {
        applyMode("interactive");
      } else {
        applyMode("default");
      }
    };

    const handleMouseLeave = () => {
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled, reducedMotion]);

  if (!enabled || reducedMotion) {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-espresso/45"
      >
        <span
          ref={labelRef}
          className="text-[11px] font-bold uppercase tracking-wider text-cream opacity-0"
        >
          View
        </span>
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-caramel"
      />
    </div>
  );
}
