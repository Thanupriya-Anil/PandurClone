"use client";

import { useState } from "react";

interface PillarItem {
  title: string;
  description: string;
}

interface StandForAccordionSectionProps {
  eyebrow: string;
  items: readonly PillarItem[];
}

export function StandForAccordionSection({
  eyebrow,
  items,
}: StandForAccordionSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative border-t border-espresso/5 bg-cream py-24 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 md:mb-16">
          <p className="text-sm font-bold uppercase tracking-widest text-caramel">
            {eyebrow}
          </p>
        </div>

        <div className="flex flex-col border-t border-espresso/10">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={item.title}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group border-b border-espresso/10 transition-colors duration-300 ${
                  isActive ? "bg-espresso/[0.045]" : "hover:bg-espresso/[0.025]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isActive}
                  className="flex w-full cursor-pointer flex-col justify-between px-4 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel md:flex-row md:items-center md:py-9"
                >
                  <span
                    className={`font-display font-black uppercase tracking-tight transition-all duration-500 ${
                      isActive
                        ? "text-3xl text-espresso md:text-6xl"
                        : "text-2xl text-espresso/30 group-hover:text-espresso/60 md:text-3xl"
                    }`}
                  >
                    {item.title}
                  </span>

                  <div
                    className={`overflow-hidden transition-all duration-500 md:w-1/3 ${
                      isActive
                        ? "mt-4 max-h-40 opacity-100 md:mt-0"
                        : "max-h-0 opacity-0 md:max-h-40"
                    }`}
                  >
                    <p className="border-l-2 border-caramel pl-6 text-base leading-relaxed text-ash md:text-lg">
                      {item.description}
                    </p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
