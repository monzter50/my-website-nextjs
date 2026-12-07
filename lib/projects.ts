import type { Locale } from "@root/i18n-config";

export type ProjectIcon = "code" | "web" | "app" | "data" | "ai" | "game" | "library";

export interface Project {
  title: string
  description: Record<Locale, string>
  /** Live site. A project with one shows as online; the rest as open source. */
  href?: string
  repoUrl?: string
  technologies: string[]
  icon: ProjectIcon
  /** Shown on the About page for recruiters. */
  featured?: boolean
}

/** Pinned GitHub repositories first (same order as the profile), then products and this site. */
export const PROJECTS: Project[] = [
  {
    title: "rn-sherpa",
    description: {
      "es-MX": "Librería ligera y sin dependencias para crear tours guiados de producto en React Native. Inspirada en Driver.js.",
      "en-US": "Lightweight, dependency-free library for guided product tours in React Native. Inspired by Driver.js."
    },
    repoUrl: "https://github.com/monzter50/rn-sherpa",
    technologies: [ "React Native", "TypeScript", "Monorepo" ],
    icon: "library",
    featured: true
  },
  {
    title: "Chassis Frontend",
    description: {
      "es-MX": "Monorepo con Turborepo de paquetes compartidos: librería de UI, hooks, cliente HTTP, CLI, kit de IA y configuraciones, publicados a npm con Changesets.",
      "en-US": "Turborepo monorepo of shared packages: UI library, hooks, HTTP client, CLI, AI kit and configs, published to npm with Changesets."
    },
    repoUrl: "https://github.com/AglayaInnovation/chassis-frontend",
    technologies: [ "Turborepo", "TypeScript", "React", "Next.js", "Changesets" ],
    icon: "library"
  },
  {
    title: "IA local",
    description: {
      "es-MX": "Chat de IA local con DeepSeek en LM Studio, sin nube ni API keys: chat en terminal, API HTTP con streaming, SDK tipado y chat web.",
      "en-US": "Local AI chat with DeepSeek on LM Studio, no cloud or API keys: terminal chat, streaming HTTP API, typed SDK and web chat."
    },
    repoUrl: "https://github.com/monzter50/boilerplate-llm-local",
    technologies: [ "TypeScript", "LM Studio", "React", "shadcn/ui", "Zod" ],
    icon: "ai"
  },
  {
    title: "API Gamification Finances",
    description: {
      "es-MX": "API REST de finanzas personales: cuentas, presupuestos, transacciones e importación de estados de cuenta.",
      "en-US": "Personal finance REST API: accounts, budgets, transactions and bank statement import."
    },
    repoUrl: "https://github.com/fintools-lab/api-gamification-finances",
    technologies: [ "Node.js", "Express", "Prisma", "PostgreSQL", "TypeScript", "Docker" ],
    icon: "data",
    featured: true
  },
  {
    title: "Gamification Finances",
    description: {
      "es-MX": "Dashboard web de finanzas personales gamificadas: presupuestos, cuentas, transacciones, metas y progreso.",
      "en-US": "Gamified personal finance web dashboard: budgets, accounts, transactions, goals and progress."
    },
    href: "https://gamification-finances.vercel.app",
    repoUrl: "https://github.com/fintools-lab/gamification-finances",
    technologies: [ "React", "TypeScript", "Tailwind CSS", "Zustand" ],
    icon: "app",
    featured: true
  },
  {
    title: "Finances MCP",
    description: {
      "es-MX": "Servidor MCP que da a Claude acceso de solo lectura a mis finanzas: cuentas, transacciones y presupuestos.",
      "en-US": "MCP server that gives Claude read-only access to my finances: accounts, transactions and budgets."
    },
    repoUrl: "https://github.com/fintools-lab/finances-mcp",
    technologies: [ "TypeScript", "MCP", "Claude" ],
    icon: "ai",
    featured: true
  },
  {
    title: "LearnAla",
    description: {
      "es-MX": "Plataforma que facilita la gestión de contenido, mide resultados y optimiza el tiempo y los recursos de tu organización.",
      "en-US": "Platform that simplifies content management, measures results and saves your organization time and resources."
    },
    href: "https://www.learnala.com/",
    technologies: [ "React", "Django", "PostgreSQL", "MUI", "AWS" ],
    icon: "web"
  },
  {
    title: "Monster Codes",
    description: {
      "es-MX": "Este sitio: mi blog y notas sobre lo que aprendo y construyo.",
      "en-US": "This site: my blog and notes on what I learn and build."
    },
    href: "https://www.monstercodes.dev/",
    repoUrl: "https://github.com/monzter50/my-website-nextjs",
    technologies: [ "Next.js", "React", "TypeScript", "MDX" ],
    icon: "web"
  }
];
