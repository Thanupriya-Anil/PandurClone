"use client";

import type { MouseEvent, ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  rx?: number;
}

export function SpotlightCard({
  children,
  className = "",
  rx = 24,
}: SpotlightCardProps) {
  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = `${e.clientX - rect.left}px`;
    const y = `${e.clientY - rect.top}px`;
    e.currentTarget.style.setProperty("--mx", x);
    e.currentTarget.style.setProperty("--my", y);
    e.currentTarget.style.setProperty("--spot", "1");
  }

  function handleMouseLeave(e: MouseEvent<HTMLDivElement>) {
    e.currentTarget.style.setProperty("--spot", "0");
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative isolate overflow-hidden ${className}`}
      style={{ "--spot": "0", "--mx": "50%", "--my": "50%" } as React.CSSProperties}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500"
        style={{
          opacity: "var(--spot)",
          background:
            "radial-gradient(260px circle at var(--mx) var(--my), rgba(197,34,31,0.14), transparent 70%)",
        }}
      />
      {children}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full text-red-deep"
        fill="none"
        preserveAspectRatio="none"
      >
        <rect
          x="1"
          y="1"
          width="calc(100% - 2px)"
          height="calc(100% - 2px)"
          rx={rx}
          stroke="currentColor"
          strokeWidth="2"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
          className="opacity-0 transition-all duration-700 ease-[var(--ease-expo)] group-hover:opacity-100 group-hover:[stroke-dashoffset:0]"
        />
      </svg>
    </div>
  );
}
