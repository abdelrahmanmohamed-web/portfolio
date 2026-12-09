"use client";

import { type ReactNode, useCallback, useEffect, useRef } from "react";
import {
  SECTION_PROGRESS,
  SECTIONS,
  type SectionId,
} from "@/constants/sections";
import { useScrollProgressActions } from "@/providers/scroll-progress-provider";

const WHEEL_DELTA_THRESHOLD = 4;
const STEP_COOLDOWN_MS = 180;
const TRANSITION_FALLBACK_MS = 900;

function canNestedElementScroll(
  target: EventTarget | null,
  container: HTMLElement,
  deltaY: number,
): boolean {
  if (deltaY === 0) return false;

  let el = target instanceof Element ? target : null;
  while (el && el !== container) {
    const { overflowY } = getComputedStyle(el);
    if (
      (overflowY === "auto" ||
        overflowY === "scroll" ||
        overflowY === "overlay") &&
      el.scrollHeight > el.clientHeight
    ) {
      if (deltaY < 0 && el.scrollTop > 0) return true;
      if (deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) {
        return true;
      }
    }
    el = el.parentElement;
  }

  return false;
}

export function HorizontalScroll({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLElement>(null);
  const activeSectionRef = useRef<SectionId>(SECTIONS[0]);
  const isTransitioningRef = useRef(false);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nextStepAllowedAtRef = useRef(0);
  const { setActiveSection, registerScroller } = useScrollProgressActions();

  const clearTransitionLock = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    isTransitioningRef.current = false;
  }, []);

  const scrollToSection = useCallback(
    (sectionId: SectionId) => {
      const container = containerRef.current;
      if (!container) return;

      const target = container.querySelector<HTMLElement>(
        `#${CSS.escape(sectionId)}`,
      );
      if (!target) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const isChangingSection = activeSectionRef.current !== sectionId;
      activeSectionRef.current = sectionId;
      setActiveSection(sectionId);

      if (prefersReducedMotion || !isChangingSection) {
        clearTransitionLock();
        target.scrollIntoView({
          behavior: "auto",
          inline: "start",
          block: "nearest",
        });
        return;
      }

      clearTransitionLock();
      isTransitioningRef.current = true;
      nextStepAllowedAtRef.current = Date.now() + STEP_COOLDOWN_MS;
      fallbackTimerRef.current = setTimeout(
        clearTransitionLock,
        TRANSITION_FALLBACK_MS,
      );

      target.scrollIntoView({
        behavior: "smooth",
        inline: "start",
        block: "nearest",
      });
    },
    [clearTransitionLock, setActiveSection],
  );

  const stepSection = useCallback(
    (direction: 1 | -1) => {
      const currentIndex = SECTIONS.indexOf(activeSectionRef.current);
      const safeIndex = currentIndex === -1 ? 0 : currentIndex;
      const nextIndex = Math.max(
        0,
        Math.min(SECTIONS.length - 1, safeIndex + direction),
      );
      if (nextIndex === safeIndex) return false;

      scrollToSection(SECTIONS[nextIndex]);
      return true;
    },
    [scrollToSection],
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const sections = container.querySelectorAll<HTMLElement>("section[id]");
    if (sections.length === 0) return;

    const isRtl = getComputedStyle(container).direction === "rtl";

    const observer = new IntersectionObserver(
      (entries) => {
        if (isTransitioningRef.current) return;

        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id in SECTION_PROGRESS) {
              activeSectionRef.current = id as SectionId;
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

    const handleScrollEnd = () => {
      if (isTransitioningRef.current) {
        clearTransitionLock();
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;

      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (
        !isHorizontal &&
        canNestedElementScroll(e.target, container, e.deltaY)
      ) {
        return;
      }

      e.preventDefault();

      if (Date.now() < nextStepAllowedAtRef.current) {
        return;
      }

      const rawDelta = isHorizontal ? e.deltaX : e.deltaY;
      const deltaUnit =
        e.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? 40
          : e.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? 800
            : 1;
      const normalizedDelta = rawDelta * deltaUnit;

      if (Math.abs(normalizedDelta) < WHEEL_DELTA_THRESHOLD) return;

      const invertRtl = isHorizontal && isRtl && !e.shiftKey;
      const direction: 1 | -1 = invertRtl
        ? normalizedDelta > 0
          ? -1
          : 1
        : normalizedDelta > 0
          ? 1
          : -1;

      stepSection(direction);
    };

    const finePointerQuery = window.matchMedia("(pointer: fine)");
    let wheelAttached = false;

    const syncWheelListener = (matches: boolean) => {
      if (matches && !wheelAttached) {
        container.addEventListener("wheel", handleWheel, { passive: false });
        wheelAttached = true;
      } else if (!matches && wheelAttached) {
        container.removeEventListener("wheel", handleWheel);
        wheelAttached = false;
      }
    };

    syncWheelListener(finePointerQuery.matches);

    const handlePointerChange = (event: MediaQueryListEvent) => {
      syncWheelListener(event.matches);
    };

    finePointerQuery.addEventListener("change", handlePointerChange);
    container.addEventListener("scrollend", handleScrollEnd);

    const unregister = registerScroller((sectionId) => {
      scrollToSection(sectionId);
    });

    const hash = window.location.hash.slice(1);
    if (hash && hash in SECTION_PROGRESS) {
      scrollToSection(hash as SectionId);
    }

    return () => {
      syncWheelListener(false);
      finePointerQuery.removeEventListener("change", handlePointerChange);
      container.removeEventListener("scrollend", handleScrollEnd);
      clearTransitionLock();
      unregister();
      observer.disconnect();
    };
  }, [
    clearTransitionLock,
    registerScroller,
    scrollToSection,
    setActiveSection,
    stepSection,
  ]);

  return (
    <main
      ref={containerRef}
      className="horizontal-scroll-track no-scrollbar relative flex h-[calc(100dvh-7rem)] max-h-[calc(100dvh-7rem)] flex-1 min-h-0 w-full snap-x snap-mandatory flex-row overflow-x-auto overflow-y-hidden scroll-auto"
    >
      {children}
    </main>
  );
}
