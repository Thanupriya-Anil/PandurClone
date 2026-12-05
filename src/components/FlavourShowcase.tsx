"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { gsap, useReducedMotion } from "@/lib/gsap";

export function FlavourShowcase() {
  const { flavours, flavourShowcase, accessibility } = siteContent;
  const reducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const bgNameRef = useRef<HTMLSpanElement | null>(null);
  const detailsFadeRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);

  const isTransitioningRef = useRef(false);
  const activeIndexRef = useRef(0);
  const touchStartXRef = useRef<number | null>(null);
  const isInViewRef = useRef(false);

  const activeFlavour = flavours[activeIndex];
  const counterLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    flavours.length
  ).padStart(2, "0")}`;

  const switchTo = useCallback(
    (nextIndex: number, explicitDir?: 1 | -1) => {
      const normalized =
        ((nextIndex % flavours.length) + flavours.length) % flavours.length;
      const current = activeIndexRef.current;

      if (normalized === current || isTransitioningRef.current) {
        return;
      }

      const direction: 1 | -1 =
        explicitDir ?? (normalized > current ? 1 : -1);

      if (reducedMotion) {
        activeIndexRef.current = normalized;
        setActiveIndex(normalized);
        return;
      }

      isTransitioningRef.current = true;
      const targetFlavour = flavours[normalized];
      const sectionEl = sectionRef.current;
      const imageEl = imageWrapRef.current;
      const bgNameEl = bgNameRef.current;
      const detailsEl = detailsFadeRef.current;
      const counterEl = counterRef.current;

      if (sectionEl) {
        gsap.to(sectionEl, {
          backgroundColor: targetFlavour.themeColor,
          duration: 0.8,
          ease: "power2.inOut",
        });
      }

      const exitTl = gsap.timeline({
        onComplete: () => {
          activeIndexRef.current = normalized;
          setActiveIndex(normalized);

          requestAnimationFrame(() => {
            const enterTl = gsap.timeline({
              onComplete: () => {
                isTransitioningRef.current = false;
              },
            });

            if (imageEl) {
              enterTl.fromTo(
                imageEl,
                {
                  x: direction * 80,
                  rotation: direction * 15,
                  opacity: 0,
                },
                {
                  x: 0,
                  rotation: 0,
                  opacity: 1,
                  duration: 0.5,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
                0
              );
            }

            if (bgNameEl) {
              enterTl.fromTo(
                bgNameEl,
                { yPercent: 100, opacity: 0 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.45,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
                0.05
              );
            }

            const fadeTargets = [detailsEl, counterEl].filter(
              (el): el is HTMLDivElement | HTMLSpanElement => Boolean(el)
            );
            if (fadeTargets.length > 0) {
              enterTl.fromTo(
                fadeTargets,
                { opacity: 0, y: 8 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.35,
                  ease: "power2.out",
                  clearProps: "transform,opacity",
                },
                0.05
              );
            }
          });
        },
      });

      if (imageEl) {
        exitTl.to(
          imageEl,
          {
            x: direction * -80,
            rotation: direction * -15,
            opacity: 0,
            duration: 0.35,
            ease: "power2.in",
          },
          0
        );
      }

      if (bgNameEl) {
        exitTl.to(
          bgNameEl,
          {
            yPercent: -90,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
          },
          0
        );
      }

      const exitFadeTargets = [detailsEl, counterEl].filter(
        (el): el is HTMLDivElement | HTMLSpanElement => Boolean(el)
      );
      if (exitFadeTargets.length > 0) {
        exitTl.to(
          exitFadeTargets,
          { opacity: 0, duration: 0.25, ease: "power2.in" },
          0
        );
      }
    },
    [flavours, reducedMotion]
  );

  const handlePrev = useCallback(() => {
    switchTo(activeIndexRef.current - 1, -1);
  }, [switchTo]);

  const handleNext = useCallback(() => {
    switchTo(activeIndexRef.current + 1, 1);
  }, [switchTo]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isInViewRef.current = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.35 }
    );
    observer.observe(section);

    const onWindowKeyDown = (event: globalThis.KeyboardEvent) => {
      if (!isInViewRef.current) {
        return;
      }
      const activeTag = document.activeElement?.tagName;
      if (activeTag === "INPUT" || activeTag === "TEXTAREA") {
        return;
      }
      if (event.key === "ArrowRight") {
        handleNext();
      } else if (event.key === "ArrowLeft") {
        handlePrev();
      }
    };

    window.addEventListener("keydown", onWindowKeyDown);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", onWindowKeyDown);
    };
  }, [handleNext, handlePrev]);

  useEffect(() => {
    if (reducedMotion || paused) {
      return;
    }

    const timer = window.setInterval(() => {
      if (!isTransitioningRef.current) {
        switchTo(activeIndexRef.current + 1, 1);
      }
    }, 6000);

    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, switchTo]);

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      event.stopPropagation();
      handleNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      event.stopPropagation();
      handlePrev();
    }
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="flavour-showcase-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(event) => {
        setPaused(true);
        touchStartXRef.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const startX = touchStartXRef.current;
        const endX = event.changedTouches[0]?.clientX ?? null;
        touchStartXRef.current = null;
        if (startX !== null && endX !== null) {
          const deltaX = endX - startX;
          if (deltaX <= -50) {
            handleNext();
          } else if (deltaX >= 50) {
            handlePrev();
          }
        }
        setPaused(false);
      }}
      className="relative overflow-hidden bg-coconut py-20 sm:py-24"
      style={reducedMotion ? { backgroundColor: activeFlavour.themeColor } : undefined}
    >
      {/* Preload all 4 flavour images so switching never flashes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0"
      >
        {flavours.map((flavour) => (
          <Image
            key={`preload-${flavour.id}`}
            src={flavour.image}
            alt=""
            width={800}
            height={600}
            loading="eager"
          />
        ))}
      </div>

      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div id="flavour-showcase-heading">
            <SectionHeading
              eyebrow={flavourShowcase.eyebrow}
              title={flavourShowcase.heading}
              subtitle={flavourShowcase.subheading}
            />
          </div>

          <div className="flex items-center gap-4">
            <span
              ref={counterRef}
              className="font-display text-lg font-semibold tabular-nums text-espresso/85"
            >
              {counterLabel}
            </span>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={accessibility.previousFlavour}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-espresso/25 bg-cream/85 text-espresso transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={accessibility.nextFlavour}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-espresso/25 bg-cream/85 text-espresso transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={accessibility.flavourSelectorLabel}
            onKeyDown={handleTabKeyDown}
            className="flex flex-wrap gap-2.5"
          >
            {flavours.map((flavour, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={flavour.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`flavour-panel-${flavour.id}`}
                  id={`flavour-tab-${flavour.id}`}
                  onClick={() => switchTo(index)}
                  className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel ${
                    isSelected
                      ? "bg-espresso text-cream shadow-soft"
                      : "border border-espresso/20 bg-cream/70 text-espresso hover:bg-cream"
                  }`}
                >
                  {flavour.name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2" aria-label="Flavour indicator dots">
            {flavours.map((flavour, index) => {
              const isCurrent = index === activeIndex;
              return (
                <button
                  key={`dot-${flavour.id}`}
                  type="button"
                  aria-label={`Select ${flavour.name}`}
                  aria-pressed={isCurrent}
                  onClick={() => switchTo(index)}
                  className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel ${
                    isCurrent ? "w-7 bg-caramel" : "w-2.5 bg-espresso/25 hover:bg-espresso/50"
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`flavour-panel-${activeFlavour.id}`}
          aria-labelledby={`flavour-tab-${activeFlavour.id}`}
          className="mt-8 grid items-center gap-8 rounded-2xl border border-espresso/12 bg-cream/90 p-6 shadow-card sm:p-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-6">
            <div
              data-cursor="View"
              className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl p-4"
              style={{ backgroundColor: activeFlavour.themeColor }}
            >
              {/* Masked large flavour name behind the product image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-1/2 -translate-y-1/2 overflow-hidden text-center"
              >
                <span
                  ref={bgNameRef}
                  className="block font-display text-4xl font-bold uppercase leading-none tracking-tight text-espresso/12 sm:text-5xl lg:text-6xl"
                >
                  {activeFlavour.name}
                </span>
              </div>

              <div ref={imageWrapRef} className="relative z-10 h-full w-full">
                <Image
                  src={activeFlavour.image}
                  alt={activeFlavour.imageAlt}
                  width={800}
                  height={600}
                  loading="eager"
                  className="h-full w-full rounded-xl object-contain"
                />
              </div>
            </div>
          </div>

          <div ref={detailsFadeRef} className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-espresso"
                style={{ backgroundColor: activeFlavour.themeColor }}
              >
                {activeFlavour.shelfLife}
              </span>
              <span className="rounded-full bg-espresso/6 px-3.5 py-1 text-xs font-semibold text-espresso/80">
                {activeFlavour.casePack}
              </span>
            </div>

            <h3
              aria-live="polite"
              className="mt-4 font-display text-3xl font-semibold text-espresso sm:text-4xl"
            >
              {activeFlavour.name}
            </h3>
            <p className="mt-1 text-base font-semibold text-caramel">
              {activeFlavour.tagline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-espresso/80">
              {activeFlavour.description}
            </p>

            <p className="mt-4 rounded-xl border border-espresso/10 bg-cream px-4 py-3 text-sm text-espresso/85">
              {activeFlavour.tastingNotes}
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {activeFlavour.packSizes.map((pack) => (
                <li
                  key={pack}
                  className="flex items-center gap-2 text-sm font-medium text-espresso"
                >
                  <Check className="h-4 w-4 shrink-0 text-caramel" aria-hidden="true" />
                  <span>{pack}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={`/products#${activeFlavour.slug}`}>
                {flavourShowcase.exploreCta}
              </Button>
              <Button
                href={`/contact?flavour=${encodeURIComponent(activeFlavour.name)}#enquiry`}
                variant="outline"
              >
                {flavourShowcase.enquireCta}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
