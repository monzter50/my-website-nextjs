import type { MetadataRoute } from "next";

import { getPublishedPosts } from "@lib/mdx";
import { localeUrls, SITE_URL } from "@lib/site";
import { i18n } from "@root/i18n-config";

/** Pages that exist in every locale. Notes are left out on purpose: that section is unlisted. */
const PAGES = [ "", "/posts", "/projects", "/about" ];

const absolute = (languages: Record<string, string>) =>
  Object.fromEntries(Object.entries(languages).map(([ key, path ]) => [ key, `${SITE_URL}${path}` ]));

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = i18n.locales.flatMap((lang) => PAGES.map((path) => ({
    url: `${SITE_URL}/${lang}${path}`,
    alternates: { languages: absolute(localeUrls(path)) }
  })));

  const posts = await Promise.all(i18n.locales.map(async (lang) =>
    (await getPublishedPosts(lang)).map((post) => ({
      url: `${SITE_URL}/${lang}/posts/${post.slug}`,
      lastModified: post.date
    }))
  ));

  return [ ...pages, ...posts.flat() ];
}
