import { HorizontalScroll } from "@/components/layout/horizontal-scroll";
import { SkylineBg } from "@/components/main/skyline-bg";
import { AboutSection } from "@/components/sections/about-section";
import { SECTIONS } from "@/constants/sections";

export function MainContent() {
  return (
    <HorizontalScroll>
      <SkylineBg
        className="absolute bottom-0 inset-s-0 z-0 h-auto select-none rtl:-scale-x-100"
        style={{ width: `${SECTIONS.length * 100}%` }}
      />
      {SECTIONS.map((id, index) => (
        <section
          key={id}
          id={id}
          className="relative z-10 flex h-full w-full min-w-full max-w-full shrink-0 snap-start snap-always justify-center items-center px-4 sm:px-8 md:px-14"
        >
          {id === "about" ? (
            <AboutSection />
          ) : (
            <div className="text-center">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                0{index + 1} / 0{SECTIONS.length}
              </span>
              <h2 className="mt-2 text-4xl font-extrabold uppercase tracking-tight">
                {id}
              </h2>
            </div>
          )}
        </section>
      ))}
    </HorizontalScroll>
  );
}
