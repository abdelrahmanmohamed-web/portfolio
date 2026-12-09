"use client";

import { useTranslations } from "next-intl";
import { ProjectCard } from "@/components/sections/project-card";
import type FeaturedProject from "@/types/project";

const MAX_FEATURED_PROJECTS = 3;

const getLampPair = (index: number, total: number): 1 | 2 | 3 => {
  if (total === 1) return 2;
  if (total === 2) return index === 0 ? 1 : 3;
  return (index + 1) as 1 | 2 | 3;
};

interface ProjectsSectionProps {
  projects: FeaturedProject[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const t = useTranslations("projects");
  const visibleProjects = projects.slice(0, MAX_FEATURED_PROJECTS);

  return (
    <div className="flex h-full w-full max-w-7xl flex-col items-center justify-center overflow-hidden px-4 py-3 pb-10 md:px-6 md:py-6 md:pb-16">
      <h2 className="mb-3 shrink-0 text-center text-xl font-extrabold uppercase tracking-tight text-text-primary sm:mb-4 sm:text-2xl md:mb-5 md:text-3xl">
        {t("title")}
      </h2>

      {visibleProjects.length === 0 ? (
        <div className="mx-auto max-w-md rounded-2xl border border-amber bg-surface-card p-8 text-center text-text-muted shadow-lg shadow-black/5 backdrop-blur-md">
          {t("empty")}
        </div>
      ) : (
        <div className="flex w-full flex-col items-center justify-center gap-4 md:h-[54dvh] md:min-h-[24rem] md:max-h-[30rem] md:flex-row md:items-stretch md:gap-8 lg:gap-10">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              lampPair={getLampPair(index, visibleProjects.length)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
