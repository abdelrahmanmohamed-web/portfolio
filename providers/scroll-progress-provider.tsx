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

interface ScrollProgressStateValue {
  activeSection: SectionId;
  progress: number;
}

interface ScrollProgressActionsValue {
  setActiveSection: (section: SectionId) => void;
  registerScroller: (fn: ScrollerFn) => () => void;
  scrollToSection: (section: SectionId) => void;
}

interface ScrollProgressContextValue
  extends ScrollProgressStateValue,
    ScrollProgressActionsValue {}

const ScrollProgressStateContext = createContext<ScrollProgressStateValue>({
  activeSection: "about",
  progress: SECTION_PROGRESS.about,
});

const ScrollProgressActionsContext = createContext<ScrollProgressActionsValue>({
  setActiveSection: () => {},
  registerScroller: () => () => {},
  scrollToSection: () => {},
});

export function ScrollProgressProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSectionState] = useState<SectionId>("about");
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

  const stateValue = useMemo(
    () => ({
      activeSection,
      progress,
    }),
    [activeSection, progress],
  );

  const actionsValue = useMemo(
    () => ({
      setActiveSection,
      registerScroller,
      scrollToSection,
    }),
    [setActiveSection, registerScroller, scrollToSection],
  );

  return (
    <ScrollProgressActionsContext value={actionsValue}>
      <ScrollProgressStateContext value={stateValue}>
        {children}
      </ScrollProgressStateContext>
    </ScrollProgressActionsContext>
  );
}

export function useScrollProgressActions(): ScrollProgressActionsValue {
  return useContext(ScrollProgressActionsContext);
}

export function useScrollProgress(): ScrollProgressContextValue {
  const state = useContext(ScrollProgressStateContext);
  const actions = useContext(ScrollProgressActionsContext);
  return { ...state, ...actions };
}
