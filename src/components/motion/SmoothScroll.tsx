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
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) {
        return;
      }

      const id = anchor.getAttribute("href")?.slice(1);
      if (!id) {
        return;
      }

      const el = document.getElementById(id);
      if (!el) {
        return;
      }

      event.preventDefault();
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(el, { immediate: false });
      } else {
        el.scrollIntoView({ behavior: "auto" });
      }

      if (el instanceof HTMLElement) {
        el.focus({ preventScroll: true });
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, [reducedMotion]);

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

    let resizeRaf = 0;
    const handleRefresh = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        lenis.resize();
        ScrollTrigger.refresh(true);
      });
    };

    if (document.fonts?.ready) {
      void document.fonts.ready.then(handleRefresh);
    }

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            handleRefresh();
          })
        : null;
    resizeObserver?.observe(document.body);

    window.addEventListener("load", handleRefresh);
    window.addEventListener("gc:preloader-complete", handleRefresh);

    return () => {
      cancelAnimationFrame(resizeRaf);
      resizeObserver?.disconnect();
      window.removeEventListener("load", handleRefresh);
      window.removeEventListener("gc:preloader-complete", handleRefresh);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash : "";

    const frameId = requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(hash.slice(1));
        if (target) {
          if (lenisRef.current && !reducedMotion) {
            lenisRef.current.scrollTo(target, { immediate: false });
          } else {
            target.scrollIntoView({ behavior: "auto" });
          }
        }
      } else if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }

      lenisRef.current?.resize();
      ScrollTrigger.refresh(true);
    });

    return () => cancelAnimationFrame(frameId);
  }, [pathname, reducedMotion]);

  return <>{children}</>;
}
