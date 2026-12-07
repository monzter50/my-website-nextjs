import { Codepen, Github, Linkedin, type LucideIcon } from "lucide-react";

export interface SocialLink {
  label: string
  href: string
  Icon: LucideIcon
}

/** Résumé PDF, linked from the home header and the About page. */
export const CV_URL = "https://s3.amazonaws.com/monstercodes.dev/assets/CV+Jose+Antonio.pdf";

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
