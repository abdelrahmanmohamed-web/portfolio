"use client";

import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { SECTIONS } from "@/constants/sections";
import { Link, usePathname } from "@/i18n/navigation";
import { useScrollProgress } from "@/providers/scroll-progress-provider";

export function MobileMenu() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const { activeSection, scrollToSection } = useScrollProgress();

  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close menu on route or locale change
  // biome-ignore lint/correctness/useExhaustiveDependencies: close drawer when navigation state changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname, locale]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-6 w-6 items-center justify-center border border-current/20 text-nav-text transition-colors hover:border-accent hover:text-accent cursor-pointer"
      >
        {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        data-open={isOpen}
        inert={!isOpen}
        className="mobile-nav-drawer fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-center gap-3 bg-nav-bg px-6 text-nav-text"
      >
        {SECTIONS.map((id, index) => {
          const isActive = pathname === "/" && activeSection === id;

          return (
            <Link
              key={id}
              href={`/#${id}`}
              style={{ "--i": index } as CSSProperties}
              aria-current={isActive ? "true" : undefined}
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  scrollToSection(id);
                  window.history.replaceState(null, "", `#${id}`);
                }
                setIsOpen(false);
              }}
              className="minimap-btn mobile-nav-item flex items-baseline gap-4 px-4 py-3 text-2xl font-extrabold uppercase tracking-tight text-limestone hover:text-accent"
            >
              <span className="font-mono text-xs tracking-widest opacity-60">
                0{index + 1}
              </span>
              <span>{t(id)}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
