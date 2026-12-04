export const SECTIONS = [
  "hero",
  "projects",
  "skills",
  "about",
  "contact",
] as const;

export type SectionId = (typeof SECTIONS)[number];

export const SECTION_PROGRESS: Record<SectionId, number> = {
  hero: 20,
  projects: 40,
  skills: 60,
  about: 80,
  contact: 100,
};
