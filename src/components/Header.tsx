"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { gsap, useGSAP, useReducedMotion } from "@/lib/gsap";

export function Header() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const lastScrollYRef = useRef(0);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    function onScroll() {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      if (menuOpen || reducedMotion) {
        setHidden(false);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (currentY <= 40) {
        setHidden(false);
      } else if (delta > 6 && currentY > 90) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastScrollYRef.current = currentY;
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen, reducedMotion]);

  useGSAP(
    () => {
      const drawer = drawerRef.current;
      const backdrop = backdropRef.current;
      if (!menuOpen || !drawer || !backdrop || reducedMotion) {
        return;
      }

      gsap.fromTo(
        backdrop,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: "power2.out" }
      );
      gsap.fromTo(
        drawer,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.35, ease: "power3.out" }
      );

      const items = drawer.querySelectorAll<HTMLElement>("[data-drawer-item]");
      if (items.length > 0) {
        gsap.fromTo(
          items,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.055,
            delay: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      }
    },
    { dependencies: [menuOpen, reducedMotion] }
  );

  const animateCloseDrawer = useCallback(() => {
    const drawer = drawerRef.current;
    const backdrop = backdropRef.current;

    if (!drawer || !backdrop || reducedMotion) {
      setMenuOpen(false);
      toggleButtonRef.current?.focus();
      return;
    }

    gsap.to(backdrop, { opacity: 0, duration: 0.22, ease: "power2.in" });
    gsap.to(drawer, {
      xPercent: 100,
      duration: 0.26,
      ease: "power3.in",
      onComplete: () => {
        setMenuOpen(false);
        toggleButtonRef.current?.focus();
      },
    });
  }, [reducedMotion]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const drawerEl = drawerRef.current;
    const focusables = drawerEl
      ? Array.from(
          drawerEl.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
      : [];

    focusables[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        animateCloseDrawer();
        return;
      }

      if (event.key === "Tab" && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, animateCloseDrawer]);

  function isLinkActive(href: string) {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 w-full transition-all duration-300 ease-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled || pathname !== "/"
            ? "border-b border-espresso/12 bg-cream/85 backdrop-blur-md shadow-soft"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <Container>
          <div className="flex h-18 items-center justify-between gap-4 sm:h-20">
            <Link
              href="/"
              aria-label={`${siteContent.brand.name} — home`}
              className="flex items-center rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
            >
              <Image
                src={siteContent.brand.logoPath}
                alt={siteContent.brand.logoAlt}
                width={120}
                height={48}
                priority
                className="h-9 w-auto object-contain md:h-12"
              />
            </Link>

            <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
              {siteContent.navLinks.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel ${
                      active
                        ? "text-caramel"
                        : "text-espresso/85 hover:text-espresso"
                    }`}
                  >
                    <span className="group/letters inline-flex">
                      <span className="sr-only">{link.label}</span>
                      <span aria-hidden="true" className="inline-flex">
                        {link.label.split("").map((ch, idx) => (
                          <span
                            key={`${link.href}-${idx}`}
                            className="inline-block transition-transform duration-300 ease-[var(--ease-pop)] group-hover/letters:-translate-y-1"
                            style={{ transitionDelay: `${idx * 22}ms` }}
                          >
                            {ch === " " ? "\u00A0" : ch}
                          </span>
                        ))}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-1 left-4 right-4 h-[2px] origin-left rounded-full bg-caramel transition-transform duration-300 ease-[var(--ease-expo)] ${
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden sm:block">
                <Button
                  href={siteContent.header.ctaHref}
                  size="sm"
                  className="!bg-espresso !px-6 !py-2.5 !text-xs !font-extrabold !uppercase !tracking-[0.16em] !text-cream hover:!bg-espresso/85"
                >
                  {siteContent.header.ctaLabel}
                </Button>
              </div>

              <button
                ref={toggleButtonRef}
                type="button"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={
                  menuOpen
                    ? siteContent.accessibility.closeMenu
                    : siteContent.accessibility.openMenu
                }
                onClick={() => {
                  if (menuOpen) {
                    animateCloseDrawer();
                  } else {
                    setMenuOpen(true);
                  }
                }}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-espresso/15 bg-cream text-espresso transition-colors hover:bg-coconut focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel lg:hidden"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {menuOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={siteContent.brand.name}
        >
          <div
            ref={backdropRef}
            className="fixed inset-0 bg-espresso/45 backdrop-blur-xs"
            onClick={animateCloseDrawer}
            aria-hidden="true"
          />
          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between bg-cream p-6 shadow-card"
          >
            <div>
              <div className="flex items-center justify-between border-b border-espresso/12 pb-4">
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-xl font-bold text-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                >
                  {siteContent.brand.name}
                </Link>
                <button
                  type="button"
                  onClick={animateCloseDrawer}
                  aria-label={siteContent.accessibility.closeMenu}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-espresso/15 text-espresso hover:bg-coconut focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-2">
                {siteContent.navLinks.map((link) => {
                  const active = isLinkActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      data-drawer-item
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel ${
                        active
                          ? "bg-coconut text-caramel"
                          : "text-espresso hover:bg-espresso/5"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div data-drawer-item className="border-t border-espresso/12 pt-5">
              <Button
                href={siteContent.header.ctaHref}
                className="w-full"
                size="md"
              >
                {siteContent.header.ctaLabel}
              </Button>
              <p className="mt-3 text-center text-xs text-espresso/65">
                {siteContent.brand.tagline}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
