"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

type TechCategory = {
  id: "frontend" | "backend" | "tools";
  lampPair: 1 | 2 | 3;
  technologies: string[];
};

const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    lampPair: 1,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "React Router",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "Lucide React",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Axios",
      "PWA",
      "Web Push",
    ],
  },
  {
    id: "tools",
    lampPair: 2,
    technologies: [
      "Vitest",
      "React Testing Library",
      "MSW",
      "ESLint",
      "Prettier",
      "Husky & lint-staged",
      "Turbopack",
      "Vercel",
      "OpenAPI / Swagger",
      "Technical SEO",
    ],
  },
  {
    id: "backend",
    lampPair: 3,
    technologies: [
      "Node.js",
      "Express 5",
      "RESTful APIs",
      "Socket.io",
      "PostgreSQL",
      "MongoDB",
      "Mongoose",
      "Supabase",
      "JWT & Sessions",
    ],
  },
];

function TechCategoryCard({
  category,
  isMobile = false,
}: {
  category: TechCategory;
  isMobile?: boolean;
}) {
  const t = useTranslations("techStack");

  return (
    <article
      data-lamp-pair={category.lampPair}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: card focus triggers mobile skyline lamp highlight
      tabIndex={0}
      className={`group flex w-full max-w-sm shrink-0 flex-col overflow-hidden rounded-2xl border border-amber bg-surface-card text-start shadow-lg shadow-black/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:min-w-0 md:flex-1 md:max-w-[21rem] md:gap-4 md:p-6 ${
        isMobile
          ? "h-[15.5rem] justify-between px-3.5 py-3"
          : "gap-2.5 px-3 py-2.5"
      }`}
    >
      <div>
        <h3 className="text-sm font-extrabold tracking-tight text-text-primary md:text-lg">
          {t(`cards.${category.id}.title`)}
        </h3>
        <p className="mt-1 text-xs leading-snug text-text-muted md:hidden">
          {t(`cards.${category.id}.shortDescription`)}
        </p>
        <p className="mt-2 hidden text-sm leading-relaxed text-text-muted md:block">
          {t(`cards.${category.id}.description`)}
        </p>
      </div>

      <ul
        aria-label={t(`cards.${category.id}.title`)}
        className="flex flex-wrap gap-1.5 md:gap-2"
      >
        {category.technologies.map((tech) => (
          <li
            key={tech}
            className="inline-flex items-center rounded-md border border-amber/40 bg-amber/10 px-2 py-0.5 font-mono text-[11px] font-medium text-text-primary transition-colors duration-200 hover:border-accent md:px-2.5 md:py-1 md:text-xs"
          >
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function TechStackSection() {
  const t = useTranslations("techStack");
  const [activeTab, setActiveTab] = useState<TechCategory["id"]>("frontend");
  const activeCategory =
    TECH_CATEGORIES.find((category) => category.id === activeTab) ??
    TECH_CATEGORIES[0];

  return (
    <div className="flex h-full w-full max-w-6xl flex-col items-center justify-start overflow-hidden py-0 pb-4 md:justify-center md:py-6 md:pb-16">
      <h2 className="mb-3 shrink-0 text-center text-xl font-extrabold uppercase tracking-tight text-text-primary sm:mb-4 sm:text-2xl md:mb-5 md:text-3xl">
        {t("title")}
      </h2>

      {/* Mobile: category tabs + single fixed-height card */}
      <div className="flex w-full max-w-sm flex-col items-center gap-3 md:hidden">
        <div
          role="tablist"
          aria-label={t("title")}
          className="grid w-full grid-cols-3 gap-1.5 rounded-xl border border-border-subtle bg-surface-card p-1 backdrop-blur-md"
        >
          {TECH_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                id={`tech-tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(category.id)}
                className={`cursor-pointer truncate rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isActive
                    ? "bg-accent text-accent-text shadow-xs"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                {t(`cards.${category.id}.title`)}
              </button>
            );
          })}
        </div>

        <div
          key={activeCategory.id}
          role="tabpanel"
          aria-labelledby={`tech-tab-${activeCategory.id}`}
          className="tab-panel-enter flex w-full justify-center"
        >
          <TechCategoryCard category={activeCategory} isMobile />
        </div>
      </div>

      {/* Desktop: 3 cards side-by-side */}
      <div className="hidden w-full md:flex md:min-h-64 md:flex-row md:items-stretch md:justify-center md:gap-6">
        {TECH_CATEGORIES.map((category) => (
          <TechCategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
