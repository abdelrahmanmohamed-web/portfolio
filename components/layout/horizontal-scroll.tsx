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
  const { setActiveSection, registerScroller } = useScrollProgressActions();

  const { contextSafe } = useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const sections = container.querySelectorAll<HTMLElement>("section[id]");
      if (sections.length === 0) return;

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

      const unregister = registerScroller((sectionId) => {
        scrollToSection(sectionId);
      });

      const hash = window.location.hash.slice(1);
      if (hash && hash in SECTION_PROGRESS) {
        scrollToSection(hash as SectionId);
      }

      return () => {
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

    const targetScroll =
      container.scrollLeft +
      (target.getBoundingClientRect().left -
        container.getBoundingClientRect().left);

    setActiveSection(sectionId);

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
