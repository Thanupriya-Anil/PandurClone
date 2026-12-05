"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, useReducedMotion } from "@/lib/gsap";

interface SmoothScrollProps {
  children: ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const handleRefresh = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };

    const handlePreloaderDone = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };

    if (document.fonts?.ready) {
      void document.fonts.ready.then(handleRefresh);
    }

    window.addEventListener("load", handleRefresh);
    window.addEventListener("gc:preloader-complete", handlePreloaderDone);

    return () => {
      window.removeEventListener("load", handleRefresh);
      window.removeEventListener("gc:preloader-complete", handlePreloaderDone);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(frameId);
  }, [pathname]);

  return <>{children}</>;
}
