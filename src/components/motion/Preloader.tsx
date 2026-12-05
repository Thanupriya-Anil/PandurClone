"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { siteContent } from "@/data/content";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

const STORAGE_KEY = "gc_preloader_seen";
let sessionDismissed = false;
const listeners = new Set<() => void>();

function subscribe(callback: () => void): () => void {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot(): boolean {
  if (typeof window === "undefined" || sessionDismissed) {
    return false;
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) !== "1";
  } catch {
    return false;
  }
}

function getServerSnapshot(): boolean {
  return false;
}

function completePreloader() {
  if (sessionDismissed) {
    return;
  }
  sessionDismissed = true;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    document.documentElement.style.overflow = "";
    window.dispatchEvent(new Event("gc:preloader-complete"));
  }
  listeners.forEach((listener) => listener());
}

export function Preloader() {
  const shouldShow = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const reducedMotion = useReducedMotion();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!shouldShow || reducedMotion) {
      document.documentElement.style.overflow = "";
      return;
    }

    document.documentElement.style.overflow = "hidden";
    const maxTimeout = window.setTimeout(() => {
      completePreloader();
    }, 2850);

    return () => {
      window.clearTimeout(maxTimeout);
      document.documentElement.style.overflow = "";
    };
  }, [shouldShow, reducedMotion]);

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      const counterEl = counterRef.current;
      const wordmark = wordmarkRef.current;

      if (!shouldShow || reducedMotion || !overlay || !counterEl || !wordmark) {
        return;
      }

      const progress = { value: 0 };
      const tl = gsap.timeline({
        onComplete: completePreloader,
      });

      tl.fromTo(
        wordmark,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
        0
      )
        .to(
          progress,
          {
            value: 100,
            duration: 1.75,
            ease: "power2.inOut",
            onUpdate: () => {
              counterEl.textContent = `${Math.round(progress.value)}%`;
            },
          },
          0.1
        )
        .to(
          overlay,
          {
            yPercent: -100,
            duration: 0.72,
            ease: "power4.inOut",
          },
          1.95
        );
    },
    { scope: overlayRef, dependencies: [shouldShow, reducedMotion] }
  );

  if (!shouldShow || reducedMotion) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-espresso px-6 text-cream"
    >
      <div ref={wordmarkRef} className="flex flex-col items-center text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-golden font-display text-2xl font-bold text-espresso shadow-card">
          GC
        </span>
        <p className="mt-4 font-display text-3xl font-bold tracking-tight text-cream sm:text-5xl">
          {siteContent.brand.name}
        </p>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-golden">
          {siteContent.brand.tagline}
        </p>
      </div>

      <div className="mt-10 flex items-center gap-3">
        <span
          ref={counterRef}
          className="font-display text-2xl font-semibold tabular-nums text-coconut sm:text-3xl"
        >
          0%
        </span>
      </div>
    </div>
  );
}
