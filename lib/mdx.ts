import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

import { IPostProps } from "@lib/types/posts.types";
import { orderByDate } from "@lib/order-by-date";

// Keep the "_posts" literal inside path.join(process.cwd(), ...): Next's output file tracing can
// only follow a static directory. A variable path makes it bundle the whole project (incl.
// .git and .next/cache) into every server function, which broke the Vercel size limit.
const POSTS_DIR = path.join(process.cwd(), "_posts");

// Locale folders and slugs come from the URL: only allow file-name characters.
const SAFE_SEGMENT = /^[\w-]+$/;

const localeDir = (locale: string) => {
  if (!SAFE_SEGMENT.test(locale)) {
    throw new Error(`Invalid posts locale: ${locale}`);
  }
  return path.join(POSTS_DIR, locale);
};

// What the .mdx frontmatter provides; slug and reading time are derived.
type Frontmatter = Omit<IPostProps, "slug" | "readingTime">;

export const getFiles = async (locale: string) => {
  return fs.readdirSync(localeDir(locale)).filter((file) => file.endsWith(".mdx"));
};

export const getFileBySlug = async (locale: string, slug: string) => {
  if (!SAFE_SEGMENT.test(locale) || !SAFE_SEGMENT.test(slug)) {
    return { notFound: true as const };
  }
  const filePath = path.join(localeDir(locale), `${slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    return { notFound: true as const };
  }

  const { data, content } = matter(fs.readFileSync(filePath, "utf8"));
  const frontmatter: IPostProps = {
    ...(data as Frontmatter),
    readingTime: readingTime(content),
    slug,
    title: data?.title ?? ""
  };

  return {
    content,
    frontmatter,
    notFound: false as const
  };
};

export const getAllFilesFrontMatter = async (locale: string): Promise<IPostProps[]> => {
  const files = await getFiles(locale);

  return files
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(localeDir(locale), file), "utf8"));
      const post: IPostProps = {
        ...(data as Frontmatter),
        readingTime: readingTime(content),
        slug: file.replace(/\.mdx$/, "")
      };
      return post;
    })
    .sort((prev, current) => Number(orderByDate(prev, current)));
};

/** Published posts for a locale, newest first. */
export const getPublishedPosts = async (locale: string): Promise<IPostProps[]> => {
  const posts = await getAllFilesFrontMatter(locale);
  return posts.filter((post) => post.published && post.locale === locale);
};
