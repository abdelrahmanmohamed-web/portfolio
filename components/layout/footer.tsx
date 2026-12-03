"use client";

import { useTranslations } from "next-intl";
import { useTheme } from "@/providers/theme-provider";

export function Footer() {
  const t = useTranslations("footer");
  const scene = useTheme();

  return (
    <footer className="shrink-0 z-50 w-full bg-nav-bg text-nav-text border-t border-current/10">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 text-xs">
        <p className="opacity-80">
          © {new Date().getFullYear()} {t("copyright")}
        </p>
        <span className="uppercase tracking-widest opacity-60 font-mono">
          {scene}
        </span>
      </div>
    </footer>
  );
}
