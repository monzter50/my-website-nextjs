import { Codepen, Github, Linkedin, type LucideIcon } from "lucide-react";

export interface SocialLink {
  label: string
  href: string
  Icon: LucideIcon
}

/** Résumé PDF (LinkedIn export), served from public/ so it ships with the site. Replace public/cv.pdf to update it. */
export const CV_URL = "/cv.pdf";

/** Author profiles, shown in the home header and the post author box. */
export const SOCIALS: SocialLink[] = [
  { label: "GitHub",
    href: "https://github.com/monzter50",
    Icon: Github },
  { label: "CodePen",
    href: "https://codepen.io/monstercodes",
    Icon: Codepen },
  { label: "LinkedIn",
    href: "https://www.linkedin.com/in/jose-antonio-gonzalez-castro-b32228138/",
    Icon: Linkedin }
];
