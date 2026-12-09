"use client";

import { useTranslations } from "next-intl";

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

export function TechStackSection() {
  const t = useTranslations("techStack");

  return (
    <div className="flex h-full w-full max-w-6xl flex-col items-center justify-center overflow-hidden py-3 pb-10 md:py-6 md:pb-16">
      <h2 className="mb-3 shrink-0 text-center text-xl font-extrabold uppercase tracking-tight text-text-primary sm:mb-4 sm:text-2xl md:mb-5 md:text-3xl">
        {t("title")}
      </h2>

      <div className="flex w-full flex-col items-center justify-center gap-2.5 md:min-h-64 md:flex-row md:items-stretch md:gap-6">
        {TECH_CATEGORIES.map((category) => (
          <article
            key={category.id}
            data-lamp-pair={category.lampPair}
            // biome-ignore lint/a11y/noNoninteractiveTabindex: card focus triggers mobile skyline lamp highlight
            tabIndex={0}
            className="group flex w-full max-w-sm shrink-0 flex-col gap-2.5 overflow-hidden rounded-2xl border border-amber bg-surface-card px-3 py-2.5 text-start shadow-lg shadow-black/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:min-w-0 md:flex-1 md:max-w-[21rem] md:gap-4 md:p-6"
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
        ))}
      </div>
    </div>
  );
}
