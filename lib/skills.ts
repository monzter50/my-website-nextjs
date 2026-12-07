import type { Icon } from "@components/dataDisplay/SkillsIcon/SkillsIcon.type";

export type SkillKey = keyof typeof Icon;
export type SkillGroup = "frontend" | "mobile" | "backend" | "testing" | "tools";

/** Skills grouped by area; the About page labels each group from the dictionary (`about.groups`). */
export const SKILL_GROUPS: Array<{ group: SkillGroup; skills: SkillKey[] }> = [
  { group: "frontend",
    skills: [ "React", "NextJs", "Typescript", "Javascript", "TailwindCss", "HTML", "CSS" ] },
  { group: "mobile",
    skills: [ "ReactNative" ] },
  { group: "backend",
    skills: [ "NodeJs", "Python", "Django" ] },
  { group: "testing",
    skills: [ "Jest", "TestingLibrary" ] },
  { group: "tools",
    skills: [ "Git" ] }
];
