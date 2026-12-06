"use client";

import { useRef } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

type HeadingTag = "h1" | "h2" | "h3" | "p" | "span";

interface SplitHeadingProps {
  text: string;
  as?: HeadingTag;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function SplitHeading({
  text,
  as = "h2",
  className = "",
  delay = 0,
  immediate = false,
}: SplitHeadingProps) {
  const headingRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const words = text.split(" ");

  useGSAP(
    () => {
      const el = headingRef.current;
      if (!el || reducedMotion) {
        return;
      }

      const wordEls = el.querySelectorAll<HTMLElement>("[data-split-word]");
      if (wordEls.length === 0) {
        return;
      }

      gsap.from(wordEls, {
        yPercent: 110,
        opacity: 0,
        duration: 0.75,
        delay,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        ...(immediate
          ? {}
          : {
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }),
      });
    },
    { scope: headingRef, dependencies: [reducedMotion, delay, immediate, text] }
  );

  const Tag = as;

  if (reducedMotion) {
    return (
      <Tag ref={headingRef as React.RefObject<never>} className={className}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag
      ref={headingRef as React.RefObject<never>}
      aria-label={text}
      className={className}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.16em] -mb-[0.16em]"
        >
          <span data-split-word className="inline-block">
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
