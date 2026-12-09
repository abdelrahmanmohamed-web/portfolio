import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProjectHero } from "@/components/projects/project-hero";
import { ReadmeRenderer } from "@/components/projects/readme-renderer";
import { TableOfContents } from "@/components/projects/table-of-contents";
import { getProjectBySlug } from "@/lib/services/github.service";
import { parseReadme } from "@/lib/services/readme.service";

export const revalidate = 3600;

interface ProjectDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getProjectBySlug(slug);

  if (!data) {
    return {};
  }

  const { project } = data;

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.imageUrl ? [{ url: project.imageUrl }] : [],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const data = await getProjectBySlug(slug);
  if (!data) {
    notFound();
  }

  const { project, readme } = data;
  const parsed = readme ? parseReadme(readme, project.title) : null;
  const cleanedMarkdown = parsed?.cleanedMarkdown ?? "";
  const headings = parsed?.headings ?? [];
  const t = await getTranslations("projects");

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <ProjectHero project={project} />

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-amber bg-surface-card p-6 backdrop-blur-md md:p-8">
            {cleanedMarkdown ? (
              <ReadmeRenderer content={cleanedMarkdown} />
            ) : (
              <p className="text-center text-sm text-text-muted">
                {t("noReadme")}
              </p>
            )}
          </div>
        </div>

        <div className="hidden lg:col-span-4 lg:block">
          <TableOfContents headings={headings} project={project} />
        </div>
      </div>
    </main>
  );
}
