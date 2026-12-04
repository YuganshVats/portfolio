import {
  siBootstrap,
  siCplusplus,
  siCss,
  siExpress,
  siFigma,
  siFirebase,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostman,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
} from "simple-icons";

export type SkillGroup = "Frontend" | "Backend" | "Tools" | "Languages";

export type Skill = {
  id: string;
  name: string;
  categories: SkillGroup[];
  hex: string;
  path: string;
};

const vscodePath =
  "M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z";

function skill(
  id: string,
  name: string,
  categories: SkillGroup[],
  icon: { hex: string; path: string },
  hexOverride?: string,
): Skill {
  return {
    id,
    name,
    categories,
    hex: hexOverride ?? icon.hex,
    path: icon.path,
  };
}

export const skillFilters: Array<"All" | SkillGroup> = [
  "All",
  "Frontend",
  "Backend",
  "Tools",
  "Languages",
];

export const skills: Skill[] = [
  // Languages
  skill("html", "HTML5", ["Languages"], siHtml5),
  skill("css", "CSS3", ["Languages"], siCss),
  skill("js", "JavaScript", ["Languages"], siJavascript),
  skill("ts", "TypeScript", ["Languages"], siTypescript),
  skill("python", "Python", ["Languages"], siPython),
  skill("cpp", "C++", ["Languages"], siCplusplus),
  skill("java", "Java", ["Languages"], siOpenjdk, "ED8B00"),

  // Frontend
  skill("react", "React", ["Frontend"], siReact),
  skill("next", "Next.js", ["Frontend"], siNextdotjs),
  skill("tailwind", "Tailwind CSS", ["Frontend"], siTailwindcss),
  skill("bootstrap", "Bootstrap", ["Frontend"], siBootstrap),

  // Backend
  skill("node", "Node.js", ["Backend"], siNodedotjs),
  skill("express", "Express.js", ["Backend"], siExpress),
  skill("mongo", "MongoDB", ["Backend"], siMongodb),
  skill("mysql", "MySQL", ["Backend"], siMysql),
  skill("firebase", "Firebase", ["Backend"], siFirebase),

  // Tools
  skill("git", "Git", ["Tools"], siGit),
  skill("github", "GitHub", ["Tools"], siGithub),
  {
    id: "vscode",
    name: "VS Code",
    categories: ["Tools"],
    hex: "007ACC",
    path: vscodePath,
  },
  skill("figma", "Figma", ["Tools"], siFigma),
  skill("postman", "Postman", ["Tools"], siPostman),
];

export function filterSkills(filter: "All" | SkillGroup) {
  if (filter === "All") return skills;
  return skills.filter((item) => item.categories.includes(filter));
}
