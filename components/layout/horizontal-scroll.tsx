"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { SECTION_PROGRESS, type SectionId } from "@/constants/sections";
import { useScrollProgress } from "@/providers/scroll-progress-provider";

export function HorizontalScroll({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLElement>(null);
  const { setActiveSection } = useScrollProgress();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const sections = container.querySelectorAll<HTMLElement>("section[id]");
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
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

    return () => observer.disconnect();
  }, [setActiveSection]);

  return (
    <main
      ref={containerRef}
      className="horizontal-scroll-track no-scrollbar flex h-full w-full flex-row overflow-x-auto overflow-y-hidden scroll-auto snap-x snap-mandatory"
    >
      {children}
    </main>
  );
}
