"use client";

import { Code2, ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import type { ReadmeHeading } from "@/lib/services/readme.service";
import type FeaturedProject from "@/types/project";

interface TableOfContentsProps {
  headings: ReadmeHeading[];
  project: FeaturedProject;
}

const HEADER_OFFSET = 120;
const BOTTOM_THRESHOLD = 24;
const SCROLL_LOCK_DURATION_MS = 600;

export function TableOfContents({ headings, project }: TableOfContentsProps) {
  const { repositoryUrl, liveDemoUrl } = project;
  const t = useTranslations("projects");
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");
  const isClickScrollingRef = useRef(false);
  const scrollLockTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (headings.length === 0) return;

    let rafId: number | null = null;

    const updateActiveHeading = () => {
      rafId = null;

      if (isClickScrollingRef.current) return;

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - BOTTOM_THRESHOLD;

      if (isAtBottom) {
        setActiveId(headings[headings.length - 1].id);
        return;
      }

      let currentId = headings[0].id;

      for (const heading of headings) {
        const element = document.getElementById(heading.id);
        if (!element) continue;

        if (element.getBoundingClientRect().top <= HEADER_OFFSET) {
          currentId = heading.id;
        } else {
          break;
        }
      }

      setActiveId(currentId);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveHeading);
    };

    updateActiveHeading();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (scrollLockTimeoutRef.current !== null) {
        window.clearTimeout(scrollLockTimeoutRef.current);
      }
    };
  }, [headings]);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();

    const target = document.getElementById(id);
    if (!target) return;

    setActiveId(id);
    isClickScrollingRef.current = true;

    if (scrollLockTimeoutRef.current !== null) {
      window.clearTimeout(scrollLockTimeoutRef.current);
    }

    scrollLockTimeoutRef.current = window.setTimeout(() => {
      isClickScrollingRef.current = false;
      scrollLockTimeoutRef.current = null;
    }, SCROLL_LOCK_DURATION_MS);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <aside className="sticky top-6 flex flex-col gap-4">
      {headings.length > 0 && (
        <nav
          aria-label={t("onThisPage")}
          className="rounded-2xl border border-amber bg-surface-card p-5 backdrop-blur-md"
        >
          <h2 className="mb-3 text-start text-xs font-bold uppercase tracking-wider text-text-muted">
            {t("onThisPage")}
          </h2>

          <ul className="flex flex-col border-s border-border-subtle text-sm">
            {headings.map((heading) => {
              const isActive = activeId === heading.id;
              const indentClass =
                heading.level >= 3
                  ? isActive
                    ? "ps-7 text-xs"
                    : "ps-6 text-xs"
                  : isActive
                    ? "ps-4"
                    : "ps-3";

              return (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => handleLinkClick(e, heading.id)}
                    className={`-ms-px block border-s-2 py-1.5 text-start transition-all duration-200 ease-out ${indentClass} ${
                      isActive
                        ? "border-accent font-semibold text-accent"
                        : "border-transparent text-text-muted hover:border-amber hover:text-text-primary"
                    }`}
                  >
                    {heading.text}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      <div className="rounded-2xl border border-amber bg-surface-card p-5 backdrop-blur-md">
        <h2 className="mb-3 text-start text-xs font-bold uppercase tracking-wider text-text-muted">
          {t("quickLinks")}
        </h2>

        <div className="flex flex-col gap-2.5">
          {liveDemoUrl ? (
            <a
              href={liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-accent-text transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
              <span>{t("liveDemo")}</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-border-subtle px-4 py-2 text-sm font-semibold text-text-muted opacity-50"
            >
              <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
              <span>{t("liveDemo")}</span>
            </span>
          )}

          <a
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber/50 px-4 py-2 text-sm font-semibold text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Code2 className="size-4 shrink-0" aria-hidden="true" />
            <span>{t("sourceCode")}</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
