import { setRequestLocale } from "next-intl/server";
import { MainContent } from "@/components/main/main-content";

export const revalidate = 3600;

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <MainContent />;
}
