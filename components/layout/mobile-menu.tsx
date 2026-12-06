"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { SECTIONS } from "@/constants/sections";
import { Link, usePathname } from "@/i18n/navigation";
import { useScrollProgress } from "@/providers/scroll-progress-provider";

gsap.registerPlugin(useGSAP);

export function MobileMenu() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const { activeSection, scrollToSection } = useScrollProgress();

  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const hasMountedRef = useRef(false);

  // Close menu on route or locale change
  // biome-ignore lint/correctness/useExhaustiveDependencies: close drawer when navigation state changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname, locale]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useGSAP(
    () => {
      const drawer = drawerRef.current;
      if (!drawer) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const offscreenX = locale === "ar" ? 100 : -100;

      if (!hasMountedRef.current) {
        hasMountedRef.current = true;
        if (!isOpen) {
          gsap.set(drawer, { autoAlpha: 0, xPercent: offscreenX });
          return;
        }
      }

      if (isOpen) {
        gsap.fromTo(
          drawer,
          { autoAlpha: 0, xPercent: offscreenX },
          {
            autoAlpha: 1,
            xPercent: 0,
            duration: prefersReducedMotion ? 0 : 0.35,
            ease: "power3.out",
            overwrite: "auto",
          },
        );

        gsap.fromTo(
          "[data-mobile-nav-item]",
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: prefersReducedMotion ? 0 : 0.3,
            stagger: prefersReducedMotion ? 0 : 0.05,
            delay: prefersReducedMotion ? 0 : 0.1,
            ease: "power3.out",
            overwrite: "auto",
          },
        );
      } else {
        gsap.to(drawer, {
          autoAlpha: 0,
          xPercent: offscreenX,
          duration: prefersReducedMotion ? 0 : 0.25,
          ease: "power2.in",
          overwrite: "auto",
        });
      }
    },
    { scope: containerRef, dependencies: [isOpen, locale] },
  );

  return (
    <div ref={containerRef} className="md:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-6 w-6 items-center justify-center border border-current/20 text-nav-text transition-colors hover:border-accent hover:text-accent cursor-pointer"
      >
        {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>

      <nav
        ref={drawerRef}
        id="mobile-nav"
        aria-label="Mobile"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className="invisible opacity-0 fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-center gap-3 bg-nav-bg px-6 text-nav-text"
      >
        {SECTIONS.map((id, index) => {
          const isActive = pathname === "/" && activeSection === id;

          return (
            <Link
              key={id}
              href={`/#${id}`}
              data-mobile-nav-item
              aria-current={isActive ? "true" : undefined}
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  scrollToSection(id);
                  window.history.replaceState(null, "", `#${id}`);
                }
                setIsOpen(false);
              }}
              className="minimap-btn flex items-baseline gap-4 px-4 py-3 text-2xl font-extrabold uppercase tracking-tight text-limestone transition-colors hover:text-accent"
            >
              <span className="font-mono text-xs tracking-widest opacity-60">
                0{index + 1}
              </span>
              <span>{t(id)}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
