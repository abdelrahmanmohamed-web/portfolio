"use client";

import { BookOpen, Code2, ExternalLink, FolderGit2 } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import type FeaturedProject from "@/types/project";

interface ProjectCardProps {
  project: FeaturedProject;
  lampPair: 1 | 2 | 3;
}

const MAX_MOBILE_TOPICS = 5;

export function ProjectCard({ project, lampPair }: ProjectCardProps) {
  const t = useTranslations("projects");
  const [imageError, setImageError] = useState(false);

  const showImage = Boolean(project.imageUrl) && !imageError;
  const extraTopicsCount = project.technologies.length - MAX_MOBILE_TOPICS;

  return (
    <article
      data-lamp-pair={lampPair}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: card focus triggers mobile skyline lamp highlight
      tabIndex={0}
      className="group flex h-[17rem] w-full max-w-sm shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-amber bg-surface-card text-start shadow-lg shadow-black/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:grid md:h-full md:min-w-0 md:flex-1 md:max-w-[24rem] lg:max-w-[26rem] md:grid-rows-[2fr_3fr_1fr]"
    >
      {/* Top 2/6: Project Image (hidden on mobile to preserve skyline space) */}
      <div className="relative hidden min-h-0 overflow-hidden border-b border-amber bg-ink/5 md:block">
        {showImage && project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 90vw, 26rem"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-amber/5 text-amber">
            <FolderGit2 className="size-9 opacity-75" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Middle 3/6: Title, Summary & Technologies */}
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-2.5 overflow-hidden border-b border-amber px-3.5 py-3 md:gap-3 md:px-3.5 md:py-4">
        <div className="min-h-0 overflow-hidden">
          <h3 className="truncate text-base font-extrabold tracking-tight text-text-primary md:text-lg">
            {project.title}
          </h3>
          <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-text-muted md:mt-2 md:text-sm">
            {project.description || t("noDescription")}
          </p>
        </div>

        {project.technologies.length > 0 && (
          <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech, index) => (
              <li
                key={tech}
                className={`shrink-0 rounded-md border border-amber/40 bg-amber/10 px-2 py-0.5 font-mono text-[11px] font-medium text-text-primary md:px-1.5 md:text-[10px] ${
                  index >= MAX_MOBILE_TOPICS ? "hidden md:inline-flex" : ""
                }`}
              >
                {tech}
              </li>
            ))}
            {extraTopicsCount > 0 && (
              <li className="shrink-0 rounded-md border border-amber/40 bg-amber/10 px-2 py-0.5 font-mono text-[11px] font-medium text-text-muted md:hidden">
                +{extraTopicsCount}
              </li>
            )}
          </ul>
        )}
      </div>

      {/* Bottom 1/6: Case Study, Source Code, Demo */}
      <div className="grid min-h-0 grid-cols-3 items-center gap-2 px-3 py-2.5 md:gap-2.5 md:px-3.5">
        <Link
          href={`/projects/${encodeURIComponent(project.title)}`}
          className="inline-flex items-center justify-center gap-1 rounded-lg bg-accent px-2 py-1.5 text-xs font-semibold text-accent-text transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <BookOpen className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{t("caseStudy")}</span>
        </Link>

        <a
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1 rounded-lg border border-amber/50 px-2 py-1.5 text-xs font-semibold text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Code2 className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{t("sourceCode")}</span>
        </a>

        {project.liveDemoUrl ? (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-amber/50 px-2 py-1.5 text-xs font-semibold text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{t("demo")}</span>
          </a>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex cursor-not-allowed items-center justify-center gap-1 rounded-lg border border-border-subtle px-2 py-1.5 text-xs font-semibold text-text-muted opacity-50"
          >
            <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{t("demo")}</span>
          </span>
        )}
      </div>
    </article>
  );
}
