import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

import { orderByDate } from "@lib/order-by-date";
import { INoteProps } from "@lib/types/notes.types";

// Keep the "_notes" literal inside path.join(process.cwd(), ...) in this module: Next's output
// file tracing can only follow a static directory (see the same note in lib/mdx.ts). Don't pass
// the directory in as a parameter from a shared helper, or the whole project gets traced.
const NOTES_DIR = path.join(process.cwd(), "_notes");

// Locale folders and slugs come from the URL: only allow file-name characters.
const SAFE_SEGMENT = /^[\w-]+$/;

/** Drafts are visible while writing locally, never in a production build. */
const showDrafts = process.env.NODE_ENV !== "production";

const localeDir = (locale: string) => {
  if (!SAFE_SEGMENT.test(locale)) {
    throw new Error(`Invalid notes locale: ${locale}`);
  }
  return path.join(NOTES_DIR, locale);
};

const isVisible = (note: INoteProps) => showDrafts || note.published === true;

const toNote = (source: string, slug: string, locale: string): { note: INoteProps, content: string } => {
  const { data, content } = matter(source);
  // YAML dates without quotes are parsed into Date objects; normalize to an ISO string.
  const date = data.date instanceof Date ? data.date.toISOString() : String(data.date ?? "");
  const tags = Array.isArray(data.tags) ? data.tags.map(String) : undefined;

  return {
    content,
    note: {
      title: String(data.title ?? slug),
      slug,
      date,
      excerpt: data.excerpt ? String(data.excerpt) : undefined,
      topic: data.topic ? String(data.topic) : undefined,
      tags,
      published: data.published === true,
      locale: data.locale ? String(data.locale) : locale,
      readingTime: readingTime(content)
    }
  };
};

const getNoteFiles = (locale: string) => {
  const dir = localeDir(locale);
  if (!fs.existsSync(dir)) {
    return [];
  }
  return fs.readdirSync(dir).filter((file) => file.endsWith(".mdx"));
};

/** Visible notes for a locale (published only in production), newest first. */
export const getNotes = async (locale: string): Promise<INoteProps[]> => {
  return getNoteFiles(locale)
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const source = fs.readFileSync(path.join(localeDir(locale), file), "utf8");
      return toNote(source, slug, locale).note;
    })
    .filter(isVisible)
    .sort((prev, current) => Number(orderByDate(prev, current)));
};

export const getNoteBySlug = async (locale: string, slug: string) => {
  if (!SAFE_SEGMENT.test(locale) || !SAFE_SEGMENT.test(slug)) {
    return { notFound: true as const };
  }
  const filePath = path.join(localeDir(locale), `${slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    return { notFound: true as const };
  }

  const { note, content } = toNote(fs.readFileSync(filePath, "utf8"), slug, locale);
  if (!isVisible(note)) {
    return { notFound: true as const };
  }

  return {
    content,
    frontmatter: note,
    notFound: false as const
  };
};
