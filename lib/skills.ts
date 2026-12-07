import { Icon } from "@components/dataDisplay/SkillsIcon/SkillsIcon.type";

export type SkillKey = keyof typeof Icon;
export type SkillGroup = "frontend" | "mobile" | "backend" | "testing" | "ai" | "tools";

/** Skills with a logo in components/Icons; anything else renders as a text chip. */
export const isSkillIcon = (skill: string): skill is SkillKey => skill in Icon;

/** Skills grouped by area; the About page labels each group from the dictionary (`about.groups`). */
export const SKILL_GROUPS: Array<{ group: SkillGroup; skills: string[] }> = [
  { group: "frontend",
    skills: [ "React", "NextJs", "Typescript", "Javascript", "Zustand", "TailwindCss", "HTML", "CSS" ] },
  { group: "mobile",
    skills: [ "ReactNative" ] },
  { group: "backend",
    skills: [ "NodeJs", "Express", "Prisma", "PostgreSQL", "Python", "Django" ] },
  { group: "testing",
    skills: [ "Jest", "TestingLibrary", "E2E", "TDD / BDD" ] },
  { group: "ai",
    skills: [ "Claude Code", "MCP", "Generative AI" ] },
  { group: "tools",
    skills: [ "Git", "AWS", "Docker" ] }
];
