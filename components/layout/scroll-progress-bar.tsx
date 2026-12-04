"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useScrollProgress } from "@/providers/scroll-progress-provider";

gsap.registerPlugin(useGSAP);

export function ScrollProgressBar() {
  const { progress } = useScrollProgress();
  const containerRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!fillRef.current) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      gsap.to(fillRef.current, {
        scaleX: progress / 100,
        duration: prefersReducedMotion ? 0 : 0.8,
        ease: "power3.out",
        overwrite: "auto",
      });
    },
    { scope: containerRef, dependencies: [progress] },
  );

  return (
    <div
      ref={containerRef}
      role="progressbar"
      aria-label="Section progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="absolute inset-x-5 bottom-1.5 mx-[10px] h-[4px] overflow-hidden bg-current/10"
    >
      <div
        ref={fillRef}
        className="h-full w-full origin-left scale-x-0 bg-amber"
        style={{ transformOrigin: "left" }}
      />
    </div>
  );
}
