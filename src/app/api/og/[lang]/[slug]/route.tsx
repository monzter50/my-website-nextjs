import { getFileBySlug, getFiles } from "@lib/mdx";
import { renderOgImage } from "@lib/og";
import { formatDate } from "@lib/utils";
import { getDictionary } from "@root/get-dictionary";
import { i18n, Locale } from "@root/i18n-config";

// An opengraph-image.tsx inside the (info) route group isn't routed (requests fall through to
// [...rest]), so post previews come from this handler, prerendered for every post.
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const params = await Promise.all(i18n.locales.map(async (lang) =>
    (await getFiles(lang)).map((file) => ({ lang,
      slug: file.replace(/\.mdx$/, "") }))
  ));
  return params.flat();
}

/** Per-post social preview: category or "Article", title, author and date. */
export async function GET(_request: Request, { params }: { params: Promise<{ lang: string, slug: string }> }) {
  const { slug } = await params;
  // dynamicParams = false: only the locales from generateStaticParams reach here.
  const lang = (await params).lang as Locale;
  const [ post, dictionary ] = await Promise.all([ getFileBySlug(lang, slug), getDictionary(lang) ]);
  if (post.notFound) {
    return new Response("Not found", { status: 404 });
  }
  const meta = post.frontmatter;
  const date = meta.date
    ? formatDate(meta.date, lang, { year: "numeric",
      month: "short",
      day: "numeric" })
    : "";
  return renderOgImage({
    title: meta.title ?? "",
    kicker: meta.category ?? dictionary.posts.article,
    footer: [ meta.author?.name, date ].filter(Boolean).join(" · ")
  });
}
