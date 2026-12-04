import { setRequestLocale } from "next-intl/server";
import { HorizontalScroll } from "@/components/layout/horizontal-scroll";
import { SECTIONS } from "@/constants/sections";

export const revalidate = 3600;

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <HorizontalScroll>
      {SECTIONS.map((id, index) => (
        <section
          key={id}
          id={id}
          className="flex h-dvh min-w-[100vw] shrink-0 snap-start items-center justify-center overflow-y-auto px-6 md:px-12"
        >
          <div className="text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              0{index + 1} / 0{SECTIONS.length}
            </span>
            <h2 className="mt-2 text-4xl font-extrabold uppercase tracking-tight">
              {id}
            </h2>
          </div>
        </section>
      ))}
    </HorizontalScroll>
  );
}
