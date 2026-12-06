"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { siteContent, type FlavourId, type SpritePropSpec } from "@/data/content";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export interface SelectorFlavourItem {
  id: FlavourId;
  name: string;
  bgHex: string;
  packImage: string;
  whatsappText: string;
}

interface WhichOneIsYoursSectionProps {
  prompt: string;
  enquireLabel: string;
  items: readonly SelectorFlavourItem[];
}

function renderBlurredProp(prop: SpritePropSpec, key: string) {
  return (
    <div
      key={key}
      className="showcase-prop absolute -translate-x-1/2 -translate-y-1/2"
      style={
        {
          "--p-x": prop.px,
          "--p-y": prop.py,
          "--p-w": prop.pw,
          "--p-x-md": prop.pxMd,
          "--p-y-md": prop.pyMd,
          "--p-w-md": prop.pwMd,
        } as CSSProperties
      }
    >
      <div
        className="ingredient-float"
        style={
          {
            filter: "blur(4px)",
            "--f-y": prop.floatY,
            "--f-rot": prop.floatRot,
            "--f-scale": prop.floatScale,
            "--f-dur": prop.floatDur,
            "--f-delay": prop.floatDelay,
          } as CSSProperties
        }
      >
        <div
          style={{
            aspectRatio: prop.aspectRatio,
            backgroundImage: "url(/ingredient/premium-flavour-props.webp)",
            backgroundRepeat: "no-repeat",
            backgroundSize: prop.bgSize,
            backgroundPosition: prop.bgPos,
            transform: `rotate(${prop.rotateDeg}deg)`,
          }}
        />
      </div>
    </div>
  );
}

export function WhichOneIsYoursSection({
  prompt,
  enquireLabel,
  items,
}: WhichOneIsYoursSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeItem = items[selectedIndex] ?? items[0];

  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden transition-colors duration-1000 ease-in-out"
      style={{ backgroundColor: activeItem.bgHex }}
    >
      {/* Floating blurred ingredient prop backdrop layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 mix-blend-overlay"
      >
        {items.map((item, idx) => {
          const flavourData = siteContent.flavours.find((f) => f.id === item.id);
          const propsList = flavourData?.spriteProps.slice(0, 7) ?? [];
          const isSelected = idx === selectedIndex;

          return (
            <div
              key={item.id}
              className="absolute inset-0 transition-all duration-700 ease-out"
              style={{
                opacity: isSelected ? 1 : 0,
                transform: isSelected ? "scale(1)" : "scale(0.95)",
              }}
            >
              {propsList.map((prop, pIdx) =>
                renderBlurredProp(prop, `${item.id}-backdrop-${pIdx}`)
              )}
            </div>
          );
        })}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-4 px-6 py-12 lg:grid-cols-2 lg:gap-12 lg:py-0">
        {/* Flavour picker column */}
        <div className="order-2 flex flex-col gap-6 md:gap-8 lg:order-1">
          <h2 className="mb-4 text-xl font-bold uppercase tracking-widest text-ink/50 md:text-2xl">
            {prompt}
          </h2>

          <div className="flex flex-col gap-3 md:gap-8">
            {items.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-pressed={isSelected}
                  className="group cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <div
                    className={`flex items-center gap-5 transition-transform duration-500 ${
                      isSelected ? "translate-x-4 md:translate-x-8" : ""
                    }`}
                  >
                    <span
                      className={`font-display text-5xl font-black uppercase tracking-tighter transition-colors duration-500 md:text-7xl lg:text-8xl ${
                        isSelected
                          ? "text-ink"
                          : "text-ink/20 group-hover:text-ink/40"
                      }`}
                    >
                      {item.name}
                    </span>
                    {isSelected ? (
                      <span
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 rounded-full bg-ink transition-transform duration-300 md:h-4 md:w-4"
                      />
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 pl-4 md:mt-10 md:pl-8">
            <WhatsAppButton
              variant="espresso"
              label={enquireLabel}
              prefillText={activeItem.whatsappText}
              className="!py-3.5 font-display text-sm font-bold"
            />
          </div>
        </div>

        {/* Right 3D pack preview stage */}
        <div className="pointer-events-none relative order-1 mx-auto flex aspect-square w-full max-w-[260px] items-center justify-center sm:max-w-md lg:order-2 lg:h-[80vh] lg:aspect-auto">
          {items.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <div
                key={item.id}
                className="absolute h-full w-full transition-all duration-700 ease-[var(--ease-expo)] lg:aspect-square lg:max-w-lg"
                style={{
                  perspective: "1000px",
                  opacity: isSelected ? 1 : 0,
                  transform: isSelected
                    ? "translateX(0px) rotateY(0deg)"
                    : "translateX(100px) rotateY(20deg)",
                }}
              >
                <Image
                  src={item.packImage}
                  alt={`${item.name} Pandur Cookie Box`}
                  fill
                  sizes="(max-width: 1024px) 90vw, 512px"
                  className="rounded-[2rem] object-cover drop-shadow-2xl"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
