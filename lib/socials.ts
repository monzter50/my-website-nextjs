import { Codepen, Github, Linkedin, type LucideIcon } from "lucide-react";

export interface SocialLink {
  label: string
  href: string
  Icon: LucideIcon
}

/** Author profiles, shown in the home header and the post author box. */
export const SOCIALS: SocialLink[] = [
  { label: "GitHub",
    href: "https://github.com/monzter50",
    Icon: Github },
  { label: "CodePen",
    href: "https://codepen.io/monstercodes",
    Icon: Codepen },
  { label: "LinkedIn",
    href: "https://www.linkedin.com/in/jose-gonzalez-b32228138/",
    Icon: Linkedin }
];
