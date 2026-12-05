"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { siteContent } from "@/data/content";
import { gsap, useReducedMotion } from "@/lib/gsap";
import { subscribeCookiePose } from "@/lib/cookieTravellerStore";

export function CookieTraveller() {
  const cookieRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { image, alt, sizePx } = siteContent.cookieTraveller;

  useEffect(() => {
    const el = cookieRef.current;
    if (!el || reducedMotion || typeof window === "undefined") {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      gsap.set(el, {
        xPercent: -50,
        yPercent: -50,
        x: -200,
        y: -200,
        opacity: 0,
        scale: 1,
        rotation: 0,
      });

      const setX = gsap.quickSetter(el, "x", "px");
      const setY = gsap.quickSetter(el, "y", "px");
      const setScale = gsap.quickSetter(el, "scale");
      const setRotation = gsap.quickSetter(el, "rotation", "deg");
      const setOpacity = gsap.quickSetter(el, "opacity");

      const unsubscribe = subscribeCookiePose((pose) => {
        setX(pose.x);
        setY(pose.y);
        setScale(pose.scale);
        setRotation(pose.rotation);
        setOpacity(pose.opacity);
      });

      return () => {
        unsubscribe();
      };
    });

    return () => {
      mm.revert();
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      ref={cookieRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[35] hidden opacity-0 lg:block"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <Image
        src={image}
        alt={alt}
        width={sizePx}
        height={sizePx}
        priority
        className="h-full w-full rounded-full object-contain drop-shadow-2xl"
      />
    </div>
  );
}
