"use client";

import { useMemo, useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

interface FloatingCookiesProps {
  images: readonly string[];
  count?: number;
  dropIn?: boolean;
  seed?: number;
  className?: string;
}

interface CookieSpec {
  id: number;
  src: string;
  size: number;
  leftPercent: number;
  topPercent: number;
  initialRotation: number;
  targetRotation: number;
  driftY: number;
  opacity: number;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function FloatingCookies({
  images,
  count = 8,
  dropIn = false,
  seed = 1979,
  className = "",
}: FloatingCookiesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const cookies = useMemo<CookieSpec[]>(() => {
    const rand = mulberry32(seed);
    const total = Math.max(1, count);
    const list: CookieSpec[] = [];

    for (let i = 0; i < total; i++) {
      const size = Math.round(60 + rand() * 120); // 60 - 180px
      const edgeBand = i % 2 === 0 ? rand() * 24 : 74 + rand() * 22;
      const leftPercent = Number(edgeBand.toFixed(1));
      const topPercent = Number((8 + (i / total) * 78 + (rand() * 10 - 5)).toFixed(1));
      const clampedTop = Math.max(4, Math.min(88, topPercent));
      const initialRotation = Math.round(rand() * 90 - 45);
      const targetRotation = Math.round(rand() * 360 - 180); // -180 to 180
      const depthRatio = (size - 60) / 120; // 0..1
      const driftY = Math.round(-(55 + depthRatio * 145)); // bigger = faster drift
      const opacity = Number((0.2 + depthRatio * 0.25).toFixed(2));

      list.push({
        id: i,
        src: images[i % images.length] ?? "/cookie-placeholder.svg",
        size,
        leftPercent,
        topPercent: clampedTop,
        initialRotation,
        targetRotation,
        driftY,
        opacity,
      });
    }

    return list;
  }, [count, images, seed]);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || reducedMotion) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const isDesktop = Boolean(context.conditions?.isDesktop);
          const cookieEls = Array.from(
            container.querySelectorAll<HTMLElement>("[data-floating-cookie]")
          );
          const activeEls = isDesktop ? cookieEls : cookieEls.slice(0, 4);

          if (dropIn && activeEls.length > 0) {
            gsap.from(activeEls, {
              y: -140,
              opacity: 0,
              duration: 1,
              stagger: 0.1,
              ease: "bounce.out",
              clearProps: "opacity",
              scrollTrigger: {
                trigger: container,
                start: "top 85%",
                once: true,
              },
            });
          }

          activeEls.forEach((el) => {
            const index = Number(el.dataset.cookieIndex ?? "0");
            const spec = cookies[index];
            if (!spec) {
              return;
            }

            const inner = el.querySelector<HTMLElement>("[data-cookie-drift]");
            if (!inner) {
              return;
            }

            gsap.to(inner, {
              y: isDesktop ? spec.driftY : Math.round(spec.driftY * 0.45),
              rotation: isDesktop ? spec.targetRotation : 0,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          });
        }
      );

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef, dependencies: [reducedMotion, dropIn, cookies] }
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {cookies.map((cookie) => (
        <div
          key={cookie.id}
          data-floating-cookie
          data-cookie-index={cookie.id}
          className={`absolute ${cookie.id >= 4 ? "hidden md:block" : ""}`}
          style={{
            left: `${cookie.leftPercent}%`,
            top: `${cookie.topPercent}%`,
            width: `${cookie.size}px`,
            height: `${cookie.size}px`,
            opacity: cookie.opacity,
          }}
        >
          <div
            data-cookie-drift
            className="h-full w-full"
            style={{
              transform: `rotate(${cookie.initialRotation}deg)`,
            }}
          >
            <Image
              src={cookie.src}
              alt=""
              width={cookie.size}
              height={cookie.size}
              loading="lazy"
              className="h-full w-full rounded-full object-contain drop-shadow-md"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
