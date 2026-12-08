"use client";

import { useTranslations } from "next-intl";
import { useScrollProgressActions } from "@/providers/scroll-progress-provider";

export function AboutSection() {
  const t = useTranslations("about");
  const { scrollToSection } = useScrollProgressActions();

  return (
    <article
      className="mt-16 flex min-w-0 flex-1 max-w-[88%] flex-col items-start rounded-2xl p-5 text-start shadow-lg shadow-black/5 backdrop-blur-md sm:mt-20 sm:max-w-xl sm:p-8 md:max-w-2xl"
      style={{
        backgroundColor: "var(--surface-card)",
        border: "1px solid var(--border-subtle)",
      }}
    >
      <h1
        className="text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl"
        style={{ color: "var(--text-primary)" }}
      >
        {t("name")}
      </h1>

      <p
        className="mt-3 max-w-prose text-sm leading-relaxed sm:mt-4 sm:text-base md:text-lg"
        style={{ color: "var(--text-muted)" }}
      >
        {t("bio")}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
        <button
          type="button"
          onClick={() => scrollToSection("projects")}
          className="cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent) sm:px-5 sm:py-2.5 sm:text-sm"
          style={{
            backgroundColor: "var(--color-accent)",
            color: "var(--accent-text)",
          }}
        >
          {t("viewWork")}
        </button>

        <button
          type="button"
          onClick={() => scrollToSection("contact")}
          className="cursor-pointer rounded-lg border border-(--border-subtle) px-4 py-2 text-xs font-semibold transition-colors duration-200 hover:border-(--color-accent) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent) sm:px-5 sm:py-2.5 sm:text-sm"
          style={{
            backgroundColor: "transparent",
            color: "var(--text-primary)",
          }}
        >
          {t("getInTouch")}
        </button>
      </div>
    </article>
  );
}
