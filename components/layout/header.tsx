"use client";

import { useLocale, useTranslations } from "next-intl";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { ScrollProgressBar } from "@/components/layout/scroll-progress-bar";
import { SECTIONS } from "@/constants/sections";
import { getPathname, Link, usePathname } from "@/i18n/navigation";
import { useScrollProgress } from "@/providers/scroll-progress-provider";

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const nextLocale = locale === "ar" ? "en" : "ar";
  const { activeSection, scrollToSection } = useScrollProgress();

  return (
    <header className="relative shrink-0 z-50 w-full bg-nav-bg text-nav-text border-b border-current/10">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-base font-extrabold tracking-tight hover:text-accent transition-colors"
        >
          {locale === "ar" ? "عبدالرحمن محمد" : "Abdelrhman Mohammad"}
        </Link>

        <nav
          aria-label="Primary"
          className="nav-section-group hidden md:flex items-center gap-4"
        >
          {SECTIONS.map((id) => (
            <Link
              key={id}
              href={`/#${id}`}
              aria-current={
                pathname === "/" && activeSection === id ? "true" : undefined
              }
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  scrollToSection(id);
                  window.history.replaceState(null, "", `#${id}`);
                }
              }}
              className="minimap-btn px-3 py-1.5 text-xs font-extrabold border-0 cursor-pointer bg-transparent text-limestone transition-colors hover:text-accent"
            >
              {t(id)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={getPathname({ href: pathname, locale: nextLocale })}
            className="rounded-full border border-current/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider hover:border-accent hover:text-accent transition-colors"
          >
            {nextLocale === "ar" ? "العربية" : "EN"}
          </a>
          <MobileMenu />
        </div>
      </div>
      <ScrollProgressBar />
    </header>
  );
}
