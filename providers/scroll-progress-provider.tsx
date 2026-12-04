"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";
import { SECTION_PROGRESS, type SectionId } from "@/constants/sections";

interface ScrollProgressContextValue {
  activeSection: SectionId;
  progress: number;
  setActiveSection: (section: SectionId) => void;
}

const ScrollProgressContext = createContext<ScrollProgressContextValue>({
  activeSection: "hero",
  progress: SECTION_PROGRESS.hero,
  setActiveSection: () => {},
});

export function ScrollProgressProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSectionState] = useState<SectionId>("hero");

  const setActiveSection = useCallback((section: SectionId) => {
    setActiveSectionState(section);
  }, []);

  const progress = SECTION_PROGRESS[activeSection];

  return (
    <ScrollProgressContext
      value={{ activeSection, progress, setActiveSection }}
    >
      {children}
    </ScrollProgressContext>
  );
}

export function useScrollProgress(): ScrollProgressContextValue {
  return useContext(ScrollProgressContext);
}
