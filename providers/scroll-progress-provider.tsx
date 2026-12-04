"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { SECTION_PROGRESS, type SectionId } from "@/constants/sections";

type ScrollerFn = (section: SectionId) => void;

interface ScrollProgressContextValue {
  activeSection: SectionId;
  progress: number;
  setActiveSection: (section: SectionId) => void;
  registerScroller: (fn: ScrollerFn) => () => void;
  scrollToSection: (section: SectionId) => void;
}

const ScrollProgressContext = createContext<ScrollProgressContextValue>({
  activeSection: "hero",
  progress: SECTION_PROGRESS.hero,
  setActiveSection: () => {},
  registerScroller: () => () => {},
  scrollToSection: () => {},
});

export function ScrollProgressProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSectionState] = useState<SectionId>("hero");
  const scrollerRef = useRef<ScrollerFn | null>(null);

  const setActiveSection = useCallback((section: SectionId) => {
    setActiveSectionState(section);
  }, []);

  const registerScroller = useCallback((fn: ScrollerFn) => {
    scrollerRef.current = fn;
    return () => {
      if (scrollerRef.current === fn) {
        scrollerRef.current = null;
      }
    };
  }, []);

  const scrollToSection = useCallback((section: SectionId) => {
    scrollerRef.current?.(section);
  }, []);

  const progress = SECTION_PROGRESS[activeSection];

  const value = useMemo(
    () => ({
      activeSection,
      progress,
      setActiveSection,
      registerScroller,
      scrollToSection,
    }),
    [
      activeSection,
      progress,
      setActiveSection,
      registerScroller,
      scrollToSection,
    ],
  );

  return (
    <ScrollProgressContext value={value}>{children}</ScrollProgressContext>
  );
}

export function useScrollProgress(): ScrollProgressContextValue {
  return useContext(ScrollProgressContext);
}
