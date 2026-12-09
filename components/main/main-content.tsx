import { HorizontalScroll } from "@/components/layout/horizontal-scroll";
import { SkylineBg } from "@/components/main/skyline-bg";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { TechStackSection } from "@/components/sections/tech-stack-section";
import { SECTIONS } from "@/constants/sections";
import getFeaturedProjects from "@/lib/services/github.service";

export async function MainContent() {
  const featuredProjects = (await getFeaturedProjects()).slice(0, 3);

  return (
    <HorizontalScroll>
      <SkylineBg
        className="absolute bottom-0 inset-s-0 z-0 h-auto select-none rtl:-scale-x-100 max-h-svh"
        style={{ width: `${SECTIONS.length * 100}%` }}
      />
      {SECTIONS.map((id) => (
        <section
          key={id}
          id={id}
          className="relative z-10 flex h-full w-full min-w-full max-w-full shrink-0 snap-start snap-always items-start justify-center px-4 pt-5 sm:px-8 md:items-center md:px-14 md:pt-0"
        >
          {id === "about" ? (
            <AboutSection />
          ) : id === "projects" ? (
            <ProjectsSection projects={featuredProjects} />
          ) : id === "tech-stack" ? (
            <TechStackSection />
          ) : (
            <ContactSection />
          )}
        </section>
      ))}
    </HorizontalScroll>
  );
}
