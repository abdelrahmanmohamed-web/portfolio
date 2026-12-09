"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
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
  const [activeIndex, setActiveIndex] = useState(0);

  const safeIndex = Math.min(
    activeIndex,
    Math.max(0, visibleProjects.length - 1),
  );
  const activeProject = visibleProjects[safeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev <= 0 ? visibleProjects.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev >= visibleProjects.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <div className="flex h-full w-full max-w-7xl flex-col items-center justify-start overflow-hidden px-4 py-0 pb-4 md:justify-center md:px-6 md:py-6 md:pb-16">
      <h2 className="mb-3 shrink-0 text-center text-xl font-extrabold uppercase tracking-tight text-text-primary sm:mb-4 sm:text-2xl md:mb-5 md:text-3xl">
        {t("title")}
      </h2>

      {visibleProjects.length === 0 ? (
        <div className="mx-auto max-w-md rounded-2xl border border-amber bg-surface-card p-8 text-center text-text-muted shadow-lg shadow-black/5 backdrop-blur-md">
          {t("empty")}
        </div>
      ) : (
        <>
          {/* Mobile: single-card switcher with tabs + prev/next */}
          <div className="flex w-full max-w-sm flex-col items-center gap-3 md:hidden">
            {visibleProjects.length > 1 && (
              <div className="flex w-full items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="inline-flex size-8 items-center justify-center rounded-lg border border-amber/50 bg-surface-card text-text-primary transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <ChevronLeft
                    className="size-4 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </button>

                <div
                  role="tablist"
                  aria-label={t("title")}
                  className="flex items-center gap-1.5"
                >
                  {visibleProjects.map((project, index) => {
                    const isActive = index === safeIndex;
                    return (
                      <button
                        key={project.id}
                        id={`project-tab-${project.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={project.title}
                        onClick={() => setActiveIndex(index)}
                        className={`h-8 min-w-9 cursor-pointer rounded-lg px-2.5 font-mono text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                          isActive
                            ? "bg-accent text-accent-text shadow-xs"
                            : "border border-border-subtle bg-surface-card text-text-muted hover:border-accent hover:text-text-primary"
                        }`}
                      >
                        {`0${index + 1}`}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="inline-flex size-8 items-center justify-center rounded-lg border border-amber/50 bg-surface-card text-text-primary transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <ChevronRight
                    className="size-4 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}

            {activeProject && (
              <div
                key={activeProject.id}
                role="tabpanel"
                aria-labelledby={`project-tab-${activeProject.id}`}
                className="tab-panel-enter flex w-full justify-center"
              >
                <ProjectCard
                  project={activeProject}
                  lampPair={getLampPair(safeIndex, visibleProjects.length)}
                />
              </div>
            )}
          </div>

          {/* Desktop: 3 cards side-by-side */}
          <div className="hidden w-full md:flex md:h-[54dvh] md:min-h-[24rem] md:max-h-[30rem] md:flex-row md:items-stretch md:justify-center md:gap-8 lg:gap-10">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                lampPair={getLampPair(index, visibleProjects.length)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
