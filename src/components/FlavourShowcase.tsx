"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { siteContent, type SpritePropSpec } from "@/data/content";
import { gsap, ScrollTrigger, useGSAP, useReducedMotion } from "@/lib/gsap";
import { getElementViewportCenter, setCookiePose } from "@/lib/cookieTravellerStore";

export function FlavourShowcase() {
  const { flavours, flavourShowcase, accessibility } = siteContent;
  const reducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const trackRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const glowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordRefs = useRef<(HTMLDivElement | null)[]>([]);
  const propsBackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const propsFrontRefs = useRef<(HTMLDivElement | null)[]>([]);
  const productRefs = useRef<(HTMLDivElement | null)[]>([]);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const renderSpriteProp = (prop: SpritePropSpec, key: string) => (
    <div
      key={key}
      className={`showcase-prop absolute -translate-x-1/2 -translate-y-1/2 ${
        prop.hideOnMobile ? "hidden md:block" : ""
      }`}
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
      <div style={{ opacity: prop.opacity }}>
        <div
          className="ingredient-float"
          style={
            {
              filter: prop.blurPx ? `blur(${prop.blurPx}px)` : undefined,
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
              maskImage: prop.maskImage,
              WebkitMaskImage: prop.maskImage,
            }}
          />
        </div>
      </div>
    </div>
  );

  useGSAP(
    () => {
      const track = trackRef.current;
      const bgEl = bgRef.current;
      const anchorEl = anchorRef.current;

      if (!track || !bgEl || reducedMotion) {
        return;
      }

      const count = flavours.length;

      // Initialize layer resting state: Flavour 0 active, Flavour 1..N ready offstage right
      flavours.forEach((_, idx) => {
        const isFirst = idx === 0;
        const glow = glowRefs.current[idx];
        const word = wordRefs.current[idx];
        const backProps = propsBackRefs.current[idx];
        const frontProps = propsFrontRefs.current[idx];
        const product = productRefs.current[idx];
        const caption = captionRefs.current[idx];

        if (glow) gsap.set(glow, { opacity: isFirst ? 1 : 0 });
        if (word) gsap.set(word, { opacity: isFirst ? 1 : 0, yPercent: 0, scale: 1 });
        if (backProps) gsap.set(backProps, { opacity: isFirst ? 1 : 0, x: isFirst ? 0 : 40 });
        if (frontProps) gsap.set(frontProps, { opacity: isFirst ? 1 : 0, x: isFirst ? 0 : 60 });
        if (product) {
          gsap.set(product, {
            opacity: isFirst ? 1 : 0,
            xPercent: isFirst ? 0 : 28,
            rotation: isFirst ? 0 : 5,
            scale: isFirst ? 1 : 0.92,
          });
        }
        if (caption) gsap.set(caption, { opacity: isFirst ? 1 : 0, y: isFirst ? 0 : 18 });
      });

      gsap.set(bgEl, { backgroundColor: flavours[0].themeColor });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.45,
          invalidateOnRefresh: true,
          onLeaveBack: () => {
            setCookiePose({ opacity: 0 });
          },
          onUpdate: (self) => {
            setScrollProgress(self.progress);
            const idx = Math.min(count - 1, Math.floor(self.progress * count));
            setActiveIndex(idx);

            if (anchorEl) {
              const center = getElementViewportCenter(anchorEl);
              setCookiePose({
                x: center.x,
                y: center.y,
                scale: 0.9,
                rotation: self.progress * 90,
                opacity: self.progress > 0.9 ? Math.max(0, 1 - (self.progress - 0.9) / 0.1) : 0,
              });
            }
          },
        },
      });

      // Continuous cross-transitions between flavours 0 -> 1 -> 2 -> 3
      for (let i = 0; i < count - 1; i++) {
        const segStart = i + 0.62;
        const dur = 0.56;
        const nextFlavour = flavours[i + 1];

        const curGlow = glowRefs.current[i];
        const nxtGlow = glowRefs.current[i + 1];
        const curWord = wordRefs.current[i];
        const nxtWord = wordRefs.current[i + 1];
        const curBack = propsBackRefs.current[i];
        const nxtBack = propsBackRefs.current[i + 1];
        const curFront = propsFrontRefs.current[i];
        const nxtFront = propsFrontRefs.current[i + 1];
        const curProduct = productRefs.current[i];
        const nxtProduct = productRefs.current[i + 1];
        const curCaption = captionRefs.current[i];
        const nxtCaption = captionRefs.current[i + 1];

        tl.to(
          bgEl,
          { backgroundColor: nextFlavour.themeColor, duration: dur, ease: "none" },
          segStart
        );

        if (curGlow) tl.to(curGlow, { opacity: 0, duration: dur, ease: "power1.inOut" }, segStart);
        if (nxtGlow) tl.to(nxtGlow, { opacity: 1, duration: dur, ease: "power1.inOut" }, segStart);

        if (curWord) {
          tl.to(
            curWord,
            { opacity: 0, xPercent: -12, scale: 1.06, duration: dur * 0.85, ease: "power2.in" },
            segStart
          );
        }
        if (nxtWord) {
          tl.fromTo(
            nxtWord,
            { opacity: 0, xPercent: 12, scale: 1.06 },
            { opacity: 1, xPercent: 0, scale: 1, duration: dur * 0.9, ease: "power2.out" },
            segStart + dur * 0.15
          );
        }

        if (curBack) {
          tl.to(curBack, { opacity: 0, x: -55, duration: dur * 0.8, ease: "power2.in" }, segStart);
        }
        if (nxtBack) {
          tl.fromTo(
            nxtBack,
            { opacity: 0, x: 55 },
            { opacity: 1, x: 0, duration: dur * 0.9, ease: "power2.out" },
            segStart + dur * 0.15
          );
        }

        if (curFront) {
          tl.to(curFront, { opacity: 0, x: -85, duration: dur * 0.75, ease: "power2.in" }, segStart);
        }
        if (nxtFront) {
          tl.fromTo(
            nxtFront,
            { opacity: 0, x: 85 },
            { opacity: 1, x: 0, duration: dur * 0.9, ease: "power2.out" },
            segStart + dur * 0.15
          );
        }

        if (curProduct) {
          tl.to(
            curProduct,
            {
              opacity: 0,
              xPercent: -30,
              rotation: -6,
              scale: 0.92,
              duration: dur * 0.85,
              ease: "power2.in",
            },
            segStart
          );
        }
        if (nxtProduct) {
          tl.fromTo(
            nxtProduct,
            { opacity: 0, xPercent: 30, rotation: 6, scale: 0.92 },
            {
              opacity: 1,
              xPercent: 0,
              rotation: 0,
              scale: 1,
              duration: dur * 0.95,
              ease: "power2.out",
            },
            segStart + dur * 0.15
          );
        }

        if (curCaption) {
          tl.to(curCaption, { opacity: 0, y: -16, duration: dur * 0.65, ease: "power2.in" }, segStart);
        }
        if (nxtCaption) {
          tl.fromTo(
            nxtCaption,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: dur * 0.85, ease: "power2.out" },
            segStart + dur * 0.2
          );
        }
      }

      // Hold the last flavour cleanly at the end of the track
      tl.to({}, { duration: 0.4 }, count - 0.1);

      scrollTriggerRef.current = tl.scrollTrigger ?? null;

      return () => {
        scrollTriggerRef.current = null;
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    { scope: trackRef, dependencies: [reducedMotion, flavours] }
  );

  const selectIndex = useCallback(
    (index: number) => {
      const normalized =
        ((index % flavours.length) + flavours.length) % flavours.length;
      const st = scrollTriggerRef.current;

      if (!reducedMotion && st && typeof window !== "undefined") {
        const targetProgress = (normalized + 0.12) / flavours.length;
        const targetY = st.start + (st.end - st.start) * targetProgress;
        window.scrollTo({ top: targetY, behavior: "smooth" });
        return;
      }

      setActiveIndex(normalized);
    },
    [flavours.length, reducedMotion]
  );

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (!document.activeElement?.closest("[data-flavour-scene]")) {
        return;
      }
      if (event.key === "ArrowRight") {
        selectIndex(activeIndex + 1);
      } else if (event.key === "ArrowLeft") {
        selectIndex(activeIndex - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, selectIndex]);

  const activeFlavour = flavours[activeIndex];

  return (
    <section
      id="flavour-showcase"
      ref={trackRef}
      data-flavour-scene
      aria-labelledby="flavour-showcase-title"
      onTouchStart={(event) => {
        touchStartXRef.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const startX = touchStartXRef.current;
        const endX = event.changedTouches[0]?.clientX ?? null;
        touchStartXRef.current = null;
        if (startX !== null && endX !== null) {
          if (endX - startX <= -50) selectIndex(activeIndex + 1);
          if (endX - startX >= 50) selectIndex(activeIndex - 1);
        }
      }}
      className={`showcase-track relative ${reducedMotion ? "" : "h-[460vh] lg:h-[520vh]"}`}
    >
      <h2 id="flavour-showcase-title" className="sr-only">
        {flavourShowcase.heading}
      </h2>

      <ul className="sr-only">
        {flavours.map((flavour) => (
          <li key={`sr-${flavour.id}`}>
            {flavour.name} — {flavour.subtitle}. {flavour.shortDesc}
          </li>
        ))}
      </ul>

      <div
        className={`${
          reducedMotion ? "relative min-h-screen" : "sticky top-0 h-screen"
        } isolate w-full overflow-hidden`}
      >
        {/* Interpolating solid base + doodle texture + vignette */}
        <div
          ref={bgRef}
          aria-hidden="true"
          className="absolute inset-0"
          style={{ backgroundColor: activeFlavour.themeColor }}
        >
          <div className="doodle-pattern absolute inset-0 opacity-[0.045]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(34,31,31,0.09)_100%)]" />
        </div>

        {/* Stacked 4-flavour crossfading layers matching pandurworld.com */}
        {flavours.map((flavour, idx) => {
          const isCurrentReduced = reducedMotion ? idx === activeIndex : idx === 0;
          const counterText = `${String(idx + 1).padStart(2, "0")} / ${String(
            flavours.length
          ).padStart(2, "0")}`;
          const spriteList = flavour.spriteProps as readonly SpritePropSpec[];

          return (
            <div
              key={`layer-${flavour.id}`}
              aria-hidden={reducedMotion ? idx !== activeIndex : idx !== activeIndex}
              className="pointer-events-none absolute inset-0"
            >
              {/* Per-flavour radial glow */}
              <div
                ref={(el) => {
                  glowRefs.current[idx] = el;
                }}
                className="absolute inset-0"
                style={{
                  backgroundImage: flavour.radialGlow,
                  opacity: isCurrentReduced ? 1 : 0,
                }}
              />

              {/* Giant background word (z-1) */}
              <div className="absolute inset-0 z-[1]">
                <div
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 flex items-start justify-center pt-[25vh] md:items-center md:pt-0"
                  style={{ opacity: isCurrentReduced ? 1 : 0 }}
                >
                  <span
                    className="text-word block whitespace-nowrap font-display font-black uppercase"
                    style={{ color: flavour.darkTint, opacity: 0.18 }}
                  >
                    {flavour.id}
                  </span>
                </div>
              </div>

              {/* Back floating sprite props (z-2) */}
              <div
                ref={(el) => {
                  propsBackRefs.current[idx] = el;
                }}
                className="pointer-events-none absolute inset-0 z-[2]"
                style={{ opacity: isCurrentReduced ? 1 : 0 }}
              >
                {spriteList
                  .filter((prop) => prop.layer === "back")
                  .map((prop, pIdx) =>
                    renderSpriteProp(prop, `${flavour.id}-back-${pIdx}`)
                  )}
              </div>

              {/* Center Box + Sachet Product Stage (z-3) */}
              <div className="pointer-events-none absolute inset-0 z-[3] flex items-center justify-center">
                <div
                  ref={(el) => {
                    productRefs.current[idx] = el;
                  }}
                  className="w-[min(80vw,42vh)] md:w-[min(34vw,50vh)]"
                  style={{ opacity: isCurrentReduced ? 1 : 0 }}
                >
                  <div
                    className="ingredient-float relative"
                    style={
                      {
                        "--f-y": "11px",
                        "--f-rot": "0.8deg",
                        "--f-scale": 1.008,
                        "--f-dur": "9.4s",
                        "--f-delay": "-2.2s",
                      } as CSSProperties
                    }
                  >
                    <div className="pointer-events-none absolute -bottom-[4%] left-1/2 h-[7%] w-[84%] -translate-x-1/2 rounded-[50%] bg-[#2a1810]/28 blur-xl md:-bottom-[5%] md:h-[8%] md:w-[88%] md:blur-2xl" />
                    <div className="pointer-events-none absolute -bottom-[1%] left-1/2 h-[3.5%] w-[62%] -translate-x-1/2 rounded-[50%] bg-[#1a0e08]/35 blur-md" />
                    <Image
                      src={flavour.boxSachetImage}
                      alt={flavour.boxSachetAlt}
                      width={1312}
                      height={1269}
                      loading="eager"
                      className="relative h-auto w-full object-contain drop-shadow-[0_8px_14px_rgba(42,24,16,0.18)] drop-shadow-[0_24px_36px_rgba(42,24,16,0.24)] drop-shadow-[0_50px_70px_rgba(42,24,16,0.20)]"
                    />
                  </div>
                </div>
              </div>

              {/* Front floating sprite props (z-4) */}
              <div
                ref={(el) => {
                  propsFrontRefs.current[idx] = el;
                }}
                className="pointer-events-none absolute inset-0 z-[4]"
                style={{ opacity: isCurrentReduced ? 1 : 0 }}
              >
                {spriteList
                  .filter((prop) => prop.layer === "front")
                  .map((prop, pIdx) =>
                    renderSpriteProp(prop, `${flavour.id}-front-${pIdx}`)
                  )}
              </div>

              {/* Caption overlays (z-5): exact pandurworld.com desktop bottom-left & mobile split */}
              <div
                ref={(el) => {
                  captionRefs.current[idx] = el;
                }}
                className="pointer-events-none absolute inset-0 z-[5]"
                style={{ opacity: isCurrentReduced ? 1 : 0 }}
              >
                {/* Mobile Top Title + Cookie */}
                <div className="absolute inset-x-0 top-[13%] px-6 text-center md:hidden">
                  <span
                    className="block text-[clamp(0.68rem,0.9vw,0.8rem)] font-bold uppercase tracking-[0.28em]"
                    style={{ color: flavour.accentHex }}
                  >
                    {flavour.subtitle}
                  </span>
                  <div className="mt-2 flex items-end justify-center gap-3">
                    <span className="font-display text-3xl font-black tracking-tight text-espresso">
                      {flavour.name}
                    </span>
                    <Image
                      src={flavour.image}
                      alt=""
                      width={480}
                      height={350}
                      loading="eager"
                      className="h-auto w-[4.75rem] shrink-0 drop-shadow-[0_10px_16px_rgba(58,35,24,0.18)]"
                    />
                  </div>
                </div>

                {/* Mobile Bottom Description + Counter */}
                <div className="absolute inset-x-0 bottom-[15%] px-6 text-center md:hidden">
                  <span className="text-lead block text-espresso/75">
                    {flavour.shortDesc}
                  </span>
                  <span
                    className="mt-3 block text-[clamp(0.62rem,0.8vw,0.72rem)] font-bold tracking-[0.3em] tabular-nums"
                    style={{ color: flavour.accentHex }}
                  >
                    {counterText}
                  </span>
                </div>

                {/* Desktop Bottom-Left Block (no border-t divider, round cookie next to title) */}
                <div className="absolute bottom-[13%] left-10 hidden w-[24rem] max-w-[32vw] md:block lg:left-16">
                  <span
                    className="block text-[clamp(0.68rem,0.9vw,0.8rem)] font-bold uppercase tracking-[0.28em]"
                    style={{ color: flavour.accentHex }}
                  >
                    {flavour.subtitle}
                  </span>
                  <div className="mt-2 flex items-end justify-start gap-4">
                    <h3 className="font-display text-4xl font-black leading-none tracking-tight text-espresso lg:text-[3.15rem]">
                      {flavour.name}
                    </h3>
                    <Image
                      src={flavour.image}
                      alt=""
                      width={480}
                      height={350}
                      loading="eager"
                      className="h-auto w-[5.5rem] shrink-0 drop-shadow-[0_10px_16px_rgba(58,35,24,0.18)] lg:w-[7.5rem]"
                    />
                  </div>
                  <div className="mt-5">
                    <p className="text-lead block text-espresso/75">
                      {flavour.shortDesc}
                    </p>
                    <span
                      className="mt-3 block text-[clamp(0.62rem,0.8vw,0.72rem)] font-bold tracking-[0.3em] tabular-nums"
                      style={{ color: flavour.accentHex }}
                    >
                      {counterText}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Anchor point for CookieTraveller handoff */}
        <div
          ref={anchorRef}
          data-cookie-anchor="scene-1"
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2"
        />

        {/* Top Bar Chrome (z-6) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[6] flex items-center justify-between px-6 pt-8 md:px-10 md:pt-10 lg:px-16">
          <span
            className="text-eyebrow transition-colors duration-300"
            style={{ color: activeFlavour.accentHex }}
          >
            {flavourShowcase.topLabel}
          </span>

          <Link
            href={flavourShowcase.topCtaHref}
            className="pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-[clamp(0.6rem,0.8vw,0.7rem)] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-espresso hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
            style={{
              color: activeFlavour.accentHex,
              borderColor: activeFlavour.accentHex,
            }}
          >
            {flavourShowcase.topCtaLabel}
          </Link>
        </div>

        {/* Bottom-Right Progress Indicator + Touch Prev/Next (z-6) */}
        <div className="absolute bottom-[6%] left-1/2 z-[6] flex -translate-x-1/2 items-center gap-4 md:bottom-10 md:left-auto md:right-10 md:translate-x-0 lg:right-16">
          {reducedMotion ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectIndex(activeIndex - 1)}
                aria-label={accessibility.previousFlavour}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-espresso/25 bg-cream/85 text-espresso"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => selectIndex(activeIndex + 1)}
                aria-label={accessibility.nextFlavour}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-espresso/25 bg-cream/85 text-espresso"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}

          <div
            role="tablist"
            aria-label={accessibility.flavourSelectorLabel}
            className="flex items-center gap-2"
          >
            {flavours.map((flavour, idx) => {
              const isCurrent = idx === activeIndex;
              const segStart = idx / flavours.length;
              const segSpan = 1 / flavours.length;
              const segFill = reducedMotion
                ? isCurrent
                  ? 1
                  : 0
                : Math.max(0, Math.min(1, (scrollProgress - segStart) / segSpan));

              return (
                <button
                  key={`seg-${flavour.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isCurrent}
                  aria-label={flavour.name}
                  onClick={() => selectIndex(idx)}
                  className="group cursor-pointer py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                >
                  <span className="sr-only">{flavour.name}</span>
                  <span className="block h-[3px] w-9 overflow-hidden rounded-full bg-espresso/15 transition-all group-hover:h-[5px] md:w-12">
                    <span
                      className="block h-full origin-left rounded-full transition-transform duration-100"
                      style={{
                        backgroundColor: flavour.accentHex,
                        transform: `scaleX(${
                          segFill > 0 ? segFill : isCurrent ? 1 : 0
                        })`,
                      }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
