"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { type ReactNode, useRef } from "react";
import { SECTION_PROGRESS, type SectionId } from "@/constants/sections";
import { useScrollProgressActions } from "@/providers/scroll-progress-provider";

gsap.registerPlugin(useGSAP);

export function HorizontalScroll({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLElement>(null);
  const isProgrammaticScrollRef = useRef(false);
  const targetScrollRef = useRef<number | null>(null);
  const { setActiveSection, registerScroller } = useScrollProgressActions();

  const { contextSafe } = useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const sections = container.querySelectorAll<HTMLElement>("section[id]");
      if (sections.length === 0) return;

      const isRtl = getComputedStyle(container).direction === "rtl";
      const reducedMotionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      );

      const observer = new IntersectionObserver(
        (entries) => {
          if (isProgrammaticScrollRef.current) return;

          for (const entry of entries) {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              if (id in SECTION_PROGRESS) {
                setActiveSection(id as SectionId);
              }
            }
          }
        },
        {
          root: container,
          threshold: 0.6,
        },
      );

      for (const section of sections) {
        observer.observe(section);
      }

      const resetTarget = () => {
        if (targetScrollRef.current !== null) {
          gsap.killTweensOf(container);
          targetScrollRef.current = null;
        }
      };

      const handleWheel = (e: WheelEvent) => {
        if (e.ctrlKey) return;

        if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) {
          resetTarget();
          return;
        }

        const maxScroll = container.scrollWidth - container.clientWidth;
        if (maxScroll <= 0) return;

        if (isProgrammaticScrollRef.current) {
          gsap.killTweensOf(container);
          isProgrammaticScrollRef.current = false;
          targetScrollRef.current = null;
        }

        e.preventDefault();

        const deltaUnit =
          e.deltaMode === WheelEvent.DOM_DELTA_LINE
            ? 40
            : e.deltaMode === WheelEvent.DOM_DELTA_PAGE
              ? container.clientHeight
              : 1;
        const delta = e.deltaY * deltaUnit * (isRtl ? -1 : 1);
        const minScroll = isRtl ? -maxScroll : 0;
        const maxBound = isRtl ? 0 : maxScroll;

        if (reducedMotionQuery.matches) {
          gsap.killTweensOf(container);
          targetScrollRef.current = null;
          container.scrollLeft = Math.max(
            minScroll,
            Math.min(maxBound, container.scrollLeft + delta),
          );
          return;
        }

        const currentTarget = targetScrollRef.current ?? container.scrollLeft;
        const nextTarget = Math.max(
          minScroll,
          Math.min(maxBound, currentTarget + delta),
        );
        targetScrollRef.current = nextTarget;

        gsap.to(container, {
          scrollLeft: nextTarget,
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
          onComplete: () => {
            targetScrollRef.current = null;
          },
        });
      };

      container.addEventListener("wheel", handleWheel, { passive: false });
      container.addEventListener("touchstart", resetTarget, { passive: true });
      container.addEventListener("pointerdown", resetTarget, { passive: true });

      const unregister = registerScroller((sectionId) => {
        scrollToSection(sectionId);
      });

      const hash = window.location.hash.slice(1);
      if (hash && hash in SECTION_PROGRESS) {
        scrollToSection(hash as SectionId);
      }

      return () => {
        container.removeEventListener("wheel", handleWheel);
        container.removeEventListener("touchstart", resetTarget);
        container.removeEventListener("pointerdown", resetTarget);
        unregister();
        observer.disconnect();
      };
    },
    { scope: containerRef, dependencies: [registerScroller, setActiveSection] },
  );

  const scrollToSection = contextSafe((sectionId: SectionId) => {
    const container = containerRef.current;
    if (!container) return;

    const target = container.querySelector<HTMLElement>(
      `#${CSS.escape(sectionId)}`,
    );
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const isRtl = getComputedStyle(container).direction === "rtl";
    const targetRect = target.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const offset = isRtl
      ? targetRect.right - containerRect.right
      : targetRect.left - containerRect.left;
    const targetScroll = container.scrollLeft + offset;

    setActiveSection(sectionId);
    targetScrollRef.current = null;

    if (prefersReducedMotion) {
      gsap.killTweensOf(container);
      isProgrammaticScrollRef.current = false;
      gsap.set(container, { scrollLeft: targetScroll });
      return;
    }

    isProgrammaticScrollRef.current = true;

    gsap.to(container, {
      scrollLeft: targetScroll,
      duration: 0.8,
      ease: "power3.out",
      overwrite: "auto",
      onComplete: () => {
        isProgrammaticScrollRef.current = false;
      },
      onInterrupt: () => {
        isProgrammaticScrollRef.current = false;
      },
    });
  });

  return (
    <main
      ref={containerRef}
      className="horizontal-scroll-track no-scrollbar flex flex-1 min-h-0 w-full flex-row overflow-x-auto overflow-y-hidden scroll-auto"
    >
      {children}
    </main>
  );
}
