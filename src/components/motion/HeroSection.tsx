"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { gsap, ScrollTrigger, useGSAP, useReducedMotion } from "@/lib/gsap";
import { setCookiePose } from "@/lib/cookieTravellerStore";

interface HeroSectionProps {
  eyebrow: string;
  headline: string;
  supportingLines: readonly string[];
  primaryCta: { readonly label: string; readonly href: string };
  secondaryCta: { readonly label: string; readonly href: string };
  image: string;
  mobileImage: string;
  imageAlt: string;
  video: string;
  mobileVideo?: string;
  poster: string;
  mobilePoster?: string;
  scrollCueLabel: string;
}

export function HeroSection({
  eyebrow,
  headline,
  supportingLines,
  primaryCta,
  secondaryCta,
  image,
  mobileImage,
  imageAlt,
  video,
  mobileVideo,
  poster,
  mobilePoster,
  scrollCueLabel,
}: HeroSectionProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const linesRef = useRef<HTMLDivElement | null>(null);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);
  const bounceIconRef = useRef<HTMLSpanElement | null>(null);
  const targetVideoTimeRef = useRef(0);
  const reducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const activeVideoSrc = isMobile && mobileVideo ? mobileVideo : video;
  const activePoster = isMobile && mobilePoster ? mobilePoster : poster;

  // Keep hero video element primed and synced to targetVideoTimeRef across desktop & mobile
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || reducedMotion) {
      return;
    }

    let primed = false;

    const syncInitial = () => {
      if (!primed && vid.readyState >= 2) {
        primed = true;
        // Brief muted play/pause nudge unlocks hardware decoder on mobile/desktop cold load
        vid
          .play()
          .then(() => {
            vid.pause();
            const target = targetVideoTimeRef.current;
            try {
              vid.currentTime = target;
            } catch {
              // Ignore seek errors before decode completes
            }
          })
          .catch(() => {
            vid.pause();
          });
      } else {
        vid.pause();
      }

      const target = targetVideoTimeRef.current;
      if (vid.readyState >= 1 && Math.abs(vid.currentTime - target) > 0.04) {
        try {
          vid.currentTime = target;
        } catch {
          // Ignore seek errors before decode completes
        }
      }
    };

    vid.addEventListener("loadedmetadata", syncInitial);
    vid.addEventListener("loadeddata", syncInitial);
    vid.addEventListener("canplay", syncInitial);

    if (vid.readyState >= 1) {
      syncInitial();
    } else {
      vid.load();
    }

    return () => {
      vid.removeEventListener("loadedmetadata", syncInitial);
      vid.removeEventListener("loadeddata", syncInitial);
      vid.removeEventListener("canplay", syncInitial);
    };
  }, [reducedMotion, activeVideoSrc]);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track || reducedMotion) {
        return;
      }

      setCookiePose({ opacity: 0 });

      const lineEls = linesRef.current
        ? Array.from(linesRef.current.querySelectorAll<HTMLElement>("[data-hero-line]"))
        : [];

      if (lineEls.length > 0) {
        gsap.set(lineEls, { opacity: 0, visibility: "hidden", y: 18 });
        gsap.set(lineEls[0], { opacity: 1, visibility: "visible", y: 0 });
      }

      if (bounceIconRef.current) {
        gsap.to(bounceIconRef.current, {
          y: 7,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const v = videoRef.current;
            const duration =
              v && Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 9.5;
            targetVideoTimeRef.current = Math.max(
              0,
              Math.min(duration - 0.04, p * (duration - 0.04))
            );
          },
        },
      });

      // Scroll cue exits right as scrolling begins (0 -> 0.12)
      if (scrollCueRef.current) {
        tl.to(
          scrollCueRef.current,
          { opacity: 0, y: 12, scale: 0.92, duration: 0.1, ease: "power1.out" },
          0
        );
      }

      // Crossfade the 3 supporting lines directly with scroll progress
      if (lineEls.length >= 3) {
        // Line 0 -> Line 1 (around 0.28 -> 0.38)
        tl.to(
          lineEls[0],
          { opacity: 0, y: -14, duration: 0.07, ease: "power2.in" },
          0.27
        )
          .set(lineEls[0], { visibility: "hidden" }, 0.34)
          .set(lineEls[1], { visibility: "visible" }, 0.33)
          .fromTo(
            lineEls[1],
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.08, ease: "power2.out" },
            0.33
          )
          // Line 1 -> Line 2 (around 0.62 -> 0.72)
          .to(
            lineEls[1],
            { opacity: 0, y: -14, duration: 0.07, ease: "power2.in" },
            0.61
          )
          .set(lineEls[1], { visibility: "hidden" }, 0.68)
          .set(lineEls[2], { visibility: "visible" }, 0.67)
          .fromTo(
            lineEls[2],
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.08, ease: "power2.out" },
            0.67
          );
      }

      // Tick-sync live videoRef.current smoothly to target without overflowing decoder seeks
      const syncVideoFrame = () => {
        const v = videoRef.current;
        if (!v || v.readyState < 2 || v.seeking) {
          return;
        }
        const target = targetVideoTimeRef.current;
        const diff = target - v.currentTime;
        if (Math.abs(diff) > 0.012) {
          v.currentTime =
            Math.abs(diff) > 0.3 ? target : v.currentTime + diff * 0.55;
        }
      };

      gsap.ticker.add(syncVideoFrame);

      return () => {
        gsap.ticker.remove(syncVideoFrame);
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === track) st.kill();
        });
      };
    },
    { scope: trackRef, dependencies: [reducedMotion, activeVideoSrc] }
  );

  return (
    <section
      ref={trackRef}
      aria-label="Pandur hero showcase"
      className={`relative bg-cream text-espresso ${
        reducedMotion ? "min-h-[100svh]" : "h-[280vh] md:h-[320vh]"
      }`}
    >
      <div
        className={`${
          reducedMotion
            ? "relative flex min-h-[100svh]"
            : "sticky top-0 flex h-[100svh]"
        } flex-col justify-between overflow-hidden`}
      >
        {/* Full-screen Scrubbed Video + High-Res Poster Backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
          <picture>
            <source media="(max-width: 767px)" srcSet={mobileImage} />
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </picture>
          {!reducedMotion ? (
            <video
              ref={videoRef}
              src={activeVideoSrc}
              muted
              playsInline
              preload="auto"
              poster={activePoster}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          ) : null}
        </div>

        {/* Soft top contrast gradient matching pandurworld.com */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(to_bottom,var(--color-cream)_0%,rgba(251,245,236,0.88)_18%,rgba(251,245,236,0.6)_34%,rgba(251,245,236,0.24)_46%,transparent_58%)] lg:bg-[linear-gradient(to_bottom,rgba(251,245,236,0.42)_0%,rgba(251,245,236,0.3)_16%,rgba(251,245,236,0.2)_32%,rgba(251,245,236,0.1)_44%,transparent_56%)]"
        />

        {/* Hero Headline & CTAs */}
        <div className="relative z-20 mx-auto w-full max-w-7xl px-6 pt-[15vh] text-center md:pt-[13vh]">
          <h1 className="sr-only">{headline}</h1>

          <div
            ref={linesRef}
            className="relative mx-auto h-[13rem] max-w-[20rem] sm:h-[11rem] sm:max-w-[30rem] lg:h-[10.5rem] lg:max-w-[46rem]"
          >
            {supportingLines.map((line, index) => (
              <div
                key={line}
                data-hero-line
                className={
                  reducedMotion
                    ? index === 0
                      ? "block"
                      : "hidden"
                    : `absolute inset-x-0 top-0 ${
                        index === 0 ? "visible opacity-100" : "invisible opacity-0"
                      }`
                }
              >
                <p className="text-hero-split font-display font-black text-balance text-espresso drop-shadow-sm whitespace-pre-line">
                  {line}
                </p>
                <p className="text-eyebrow mt-4 font-bold tracking-[0.24em] text-espresso drop-shadow-sm">
                  {eyebrow}
                </p>
              </div>
            ))}
          </div>

          <div className="relative z-20 mt-4 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <MagneticButton>
              <Link
                href={primaryCta.href}
                className="group/sweep relative isolate inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-9 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-espresso shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 origin-bottom translate-y-full bg-espresso transition-transform duration-500 ease-[var(--ease-expo)] group-hover/sweep:translate-y-0"
                />
                <span className="transition-colors duration-500 group-hover/sweep:text-white">
                  {primaryCta.label}
                </span>
              </Link>
            </MagneticButton>

            <MagneticButton>
              <Link
                href={secondaryCta.href}
                className="group/sweep relative isolate inline-flex items-center justify-center overflow-hidden rounded-full bg-caramel px-9 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-white shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 origin-bottom translate-y-full bg-espresso transition-transform duration-500 ease-[var(--ease-expo)] group-hover/sweep:translate-y-0"
                />
                <span className="transition-colors duration-500 group-hover/sweep:text-white">
                  {secondaryCta.label}
                </span>
              </Link>
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div
          ref={scrollCueRef}
          aria-hidden="true"
          className="relative z-20 mt-auto flex flex-col items-center gap-2 pb-10 text-espresso/90"
        >
          <span className="block text-center text-xs font-bold uppercase tracking-[0.2em]">
            {scrollCueLabel}
          </span>
          <span ref={bounceIconRef} className="inline-flex">
            <ArrowDown className="h-4 w-4 text-espresso/75" />
          </span>
        </div>
      </div>
    </section>
  );
}
