import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getProjectBySlug } from "@/lib/services/github.service";

export const revalidate = 3600;

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const data = await getProjectBySlug(slug);
  if (!data) {
    notFound();
  }

  return <main />;
}
