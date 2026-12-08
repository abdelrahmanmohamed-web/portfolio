export const SECTIONS = ["about", "projects", "tech-stack", "contact"] as const;

export type SectionId = (typeof SECTIONS)[number];

export const SECTION_PROGRESS: Record<SectionId, number> = {
  about: 25,
  projects: 50,
  "tech-stack": 75,
  contact: 100,
};
