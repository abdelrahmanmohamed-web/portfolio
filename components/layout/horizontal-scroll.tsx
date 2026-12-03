"use client";

import { useEffect, useRef } from "react";

export function HorizontalScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      const isRtl =
        getComputedStyle(el).direction === "rtl" ||
        document.documentElement.dir === "rtl";
      el.scrollBy({
        left: isRtl ? -e.deltaY : e.deltaY,
        behavior: "instant",
      });
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <main
      ref={containerRef}
      className="flex h-full w-full flex-row overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory"
    >
      {children}
    </main>
  );
}
