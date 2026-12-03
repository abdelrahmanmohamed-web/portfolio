"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const SECTION_IDS = ["hero", "about", "skills", "projects", "contact"] as const;

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <header className="shrink-0 z-50 w-full bg-nav-bg text-nav-text border-b border-current/10">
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
          {SECTION_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="minimap-btn px-3 py-1.5 text-xs font-extrabold border-0 cursor-pointer bg-transparent text-limestone transition-colors hover:text-accent"
            >
              {t(id)}
            </a>
          ))}
        </nav>

        <Link
          href={pathname}
          locale={nextLocale}
          className="rounded-full border border-current/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider hover:border-accent hover:text-accent transition-colors"
        >
          {nextLocale === "ar" ? "العربية" : "EN"}
        </Link>
      </div>
    </header>
  );
}
