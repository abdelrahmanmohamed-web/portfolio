"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Theme = "day" | "dusk" | "night";

const ThemeContext = createContext<Theme>("day");

/**
 * Resolves the theme based on the user's local hour (0-23):
 * - Sunrise (05:00 - 06:59) & Sunset (17:00 - 18:59) -> "dusk"
 * - Daytime (07:00 - 16:59) -> "day"
 * - Night (19:00 - 04:59) -> "night"
 */
export function getThemeByHour(hour: number): Theme {
  switch (true) {
    case (hour >= 5 && hour < 7) || (hour >= 17 && hour < 19):
      return "dusk";
    case hour >= 7 && hour < 17:
      return "day";
    default:
      return "night";
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("day");

  useEffect(() => {
    const syncTheme = () => {
      const nextTheme = getThemeByHour(new Date().getHours());
      setTheme(nextTheme);
      document.documentElement.setAttribute("data-theme", nextTheme);
    };

    syncTheme();
    const timer = window.setInterval(syncTheme, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return <ThemeContext value={theme}>{children}</ThemeContext>;
}

export function useTheme(): Theme {
  return useContext(ThemeContext);
}
