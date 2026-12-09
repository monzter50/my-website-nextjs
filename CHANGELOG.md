# Changelog

## v2.2.1 — 2026-12-08

### Docs
- Personal finance processes note: how I fill my spreadsheet today, how credit cards, installments
  and cashback work, open questions, and proposals for budgeting around statement cuts and marking
  planned vs. unplanned spending (#48).

### Chores
- Git hooks are executable again, so commits run lint and commitlint (#49).

## v2.2.0 — 2026-12-07

### Features
- Writing-first home: latest posts and a short "About me" teaser; the navbar links to real pages
  (Home, Blog, Projects, About me) and marks the current one (#42).
- New `/about` page for recruiters: role, location, languages, contact, experience, skills by
  area, education, certifications, featured projects and latest posts (#42, #44).
- Projects follow the pinned GitHub repositories, with descriptions in both languages (#42).
- Notes & reflections section for study notes, unlisted and `noindex` (#35, #37, #40).
- Mermaid diagrams in posts and notes, themed for light and dark (#38).
- Editorial post layout: kicker, deck, byline, cover image, topics, author box and more posts (#36).
- SEO: canonical and hreflang links, `sitemap.xml`, `robots.txt`, generated social preview images,
  and Person / BlogPosting structured data (#46).
- `/about` prints as a clean CV (#46).

### Fixes
- Vercel: the posts function exceeded the 250 MB limit; MDX reads are traceable again (#34).
- Footer logo and "Download CV" no longer depend on deleted S3 files (#43, #45).
- TypeScript errors; experience dates and titles match LinkedIn; Spanish accents (#33, #42, #44).

### Chores
- pnpm replaces yarn as the only package manager (#33).
- Lint formatting (#39).

## v2.1.0 — 2026-10-18

### Features
- Astronaut space theme with light, dark and system modes (#29).
- Monster Codes mascot redrawn as a themed SVG for the hero and 404 page (#31).
- Blog posts compiled on the server (`next-mdx-remote/rsc`) with styled MDX elements: heading
  anchors, tables and task lists (GFM), callouts, and code blocks with light/dark Shiki themes,
  copy button, titles and line highlighting (#30).
- Post header with excerpt, author, localized date and reading time; prev/next navigation (#30).
- Syntax highlighting with rehype-pretty-code; metadata for all pages; App Router migration
  (#18, #20).

### Fixes
- Broken whitebox image in the testing post; inline code rendering as a block (#30).
- Upgraded Next.js, React and next-mdx-remote to patched versions so Vercel deploys again (#28).

### Chores
- yarn is the only package manager (`package-lock.json` removed, `packageManager` pinned) (#30).
- Images converted to WebP, ESLint config upgraded and `any` types removed, Node 24 for Vercel
  (#21, #24, #28).
- Project Claude Code skills and `CLAUDE.md` (#28, #30).
