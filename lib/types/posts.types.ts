export interface IAuthor {
  name: string
  picture?: string
}

export interface IReadingTime {
  text: string
  minutes: number
  words: number
}

export interface IPostProps {
  title?: string
  author?: IAuthor
  excerpt?: string
  slug: string
  date: string
  published?: boolean
  locale?: string
  readingTime?: IReadingTime
  /** Kicker above the title, e.g. "Testing". Falls back to a localized "Article". */
  category?: string
  /** Topic tags listed at the end of the post. */
  tags?: string[]
  /** Optional lead image under the title: a /public path or an allowed remote URL. */
  coverImage?: string
  /** Credit line under the lead image, e.g. "Unsplash / Jane Doe". */
  coverCredit?: string
}
