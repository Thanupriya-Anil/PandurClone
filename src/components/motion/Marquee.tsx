"use client";

import type { ReactNode } from "react";

interface MarqueeProps {
  children: ReactNode;
  speed?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  className?: string;
}

export function Marquee({
  children,
  speed = 34,
  direction = "left",
  pauseOnHover = true,
  className = "",
}: MarqueeProps) {
  const animationName =
    direction === "right" ? "marquee-scroll-reverse" : "marquee-scroll";

  return (
    <div
      className={`overflow-hidden ${pauseOnHover ? "marquee-group" : ""} ${className}`}
    >
      <div
        className={
          direction === "right" ? "marquee-track-reverse" : "marquee-track"
        }
        style={{
          animationName,
          animationDuration: `${speed}s`,
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
