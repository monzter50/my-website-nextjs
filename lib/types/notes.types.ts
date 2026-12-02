import { IReadingTime } from "@lib/types/posts.types";

/** Study notes & reflections: `_notes/<locale>/<slug>.mdx`. */
export interface INoteProps {
  title: string
  slug: string
  date: string
  excerpt?: string
  /** What you were studying: a course, book or topic, e.g. "Next.js course". */
  topic?: string
  tags?: string[]
  /** Drafts (false/missing) show in `pnpm dev` only, never in production. */
  published?: boolean
  locale?: string
  readingTime?: IReadingTime
}
