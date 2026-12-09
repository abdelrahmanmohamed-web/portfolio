import { ArrowLeft, Code2, ExternalLink, FolderGit2 } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type FeaturedProject from "@/types/project";

interface ProjectHeroProps {
  project: FeaturedProject;
}

export async function ProjectHero({ project }: ProjectHeroProps) {
  const t = await getTranslations("projects");

  return (
    <header className="flex flex-col gap-6">
      <div className="flex items-center justify-start">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-xl border border-amber/50 bg-surface-card px-4 py-2 text-sm font-semibold text-text-primary backdrop-blur-md transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <ArrowLeft
            className="size-4 shrink-0 rtl:rotate-180"
            aria-hidden="true"
          />
          <span>{t("backToProjects")}</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-amber bg-surface-card p-6 shadow-lg backdrop-blur-md md:p-8 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="flex flex-col gap-5 text-start lg:col-span-7">
          <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl md:text-4xl">
              {project.title}
            </h1>
            <p className="text-sm leading-relaxed text-text-muted sm:text-base">
              {project.description || t("noDescription")}
            </p>
          </div>

          {project.technologies.length > 0 && (
            <ul aria-label="Technologies" className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-amber/40 bg-amber/10 px-2.5 py-1 font-mono text-xs font-medium text-text-primary"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-text transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                <span>{t("liveDemo")}</span>
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-border-subtle px-5 py-2.5 text-sm font-semibold text-text-muted opacity-50"
              >
                <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                <span>{t("liveDemo")}</span>
              </span>
            )}

            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber/50 px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Code2 className="size-4 shrink-0" aria-hidden="true" />
              <span>{t("sourceCode")}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-amber/40 bg-surface-card">
            {project.imageUrl ? (
              <Image
                src={project.imageUrl}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-amber/5 text-amber">
                <FolderGit2 className="size-12 opacity-75" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
