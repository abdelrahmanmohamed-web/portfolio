"use client";

import { useLocale } from "next-intl";
import type { CSSProperties } from "react";
import { useScrollProgress } from "@/providers/scroll-progress-provider";

export function ScrollProgressBar() {
  const locale = useLocale();
  const { progress } = useScrollProgress();

  return (
    <div
      role="progressbar"
      aria-label="Section progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="absolute inset-x-5 bottom-1.5 mx-2.5 h-1 overflow-hidden bg-current/10"
    >
      <div
        style={{ "--progress": progress / 100 } as CSSProperties}
        className={`scroll-progress-fill h-full w-full bg-amber ${
          locale === "ar" ? "origin-right" : "origin-left"
        }`}
      />
    </div>
  );
}
