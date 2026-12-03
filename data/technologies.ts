import {
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJsSquare,
  FaReact,
} from "react-icons/fa";
import { RiNextjsFill, RiSupabaseLine } from "react-icons/ri";
import { SiShadcnui, SiTailwindcss, SiTypescript } from "react-icons/si";

export const technologies = [
  { id: "html", name: "HTML5", Icon: FaHtml5 },
  { id: "css", name: "CSS3", Icon: FaCss3Alt },
  { id: "js", name: "JavaScript", Icon: FaJsSquare },
  { id: "tailwind", name: "Tailwind CSS", Icon: SiTailwindcss },
  { id: "ts", name: "TypeScript", Icon: SiTypescript },
  { id: "react", name: "React", Icon: FaReact },
  { id: "next", name: "Next.js", Icon: RiNextjsFill },
  { id: "supabase", name: "Supabase", Icon: RiSupabaseLine },
  { id: "git", name: "Git", Icon: FaGitAlt },
  { id: "github", name: "GitHub", Icon: FaGithub },
  { id: "shadcn", name: "shadcn/ui", Icon: SiShadcnui },
];
