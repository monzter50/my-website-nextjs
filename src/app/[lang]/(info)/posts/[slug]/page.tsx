import { ArrowRight } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import renderMDX from "@components/MDX/custom-mdx";
import Breadcrumb from "@components/Navigation/Breadcrumb";
import { JsonLd } from "@components/SEO";
import { Wrapper } from "@components/Surfaces";
import { Avatar, AvatarFallback, AvatarImage } from "@components/ui/avatar";
import { Badge } from "@components/ui/badge";
import { getFileBySlug, getFiles, getPublishedPosts } from "@lib/mdx";
import { AUTHOR_NAME, SITE_NAME, SITE_URL } from "@lib/site";
import { SOCIALS } from "@lib/socials";
import { IPostProps } from "@lib/types/posts.types";
import { formatDate } from "@lib/utils";
import { getDictionary } from "@root/get-dictionary";
import { i18n, Locale } from "@root/i18n-config";

interface Props {
  params: Promise<{
    slug: string
    lang: Locale
  }>
}

/** How many other posts to list under "More from this author". */
const MORE_POSTS = 4;

const minutes = (post: IPostProps) => Math.max(1, Math.round(post.readingTime?.minutes ?? 0));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang } = await params;
  const post = await getFileBySlug(lang, slug);
  if (post.notFound) {
    return {
      title: "Post Not Found | Monster Codes"
    };
  }
  const meta = post.frontmatter;

  return {
    title: `${meta.title} | Monster Codes`,
    description: meta.excerpt ?? "",
    alternates: { canonical: `/${lang}/posts/${slug}` },
    openGraph: {
      title: meta.title ?? "",
      description: meta.excerpt ?? "",
      type: "article",
      authors: [ meta.author?.name ?? "Monster Codes" ],
      publishedTime: meta.date ?? "",
      tags: Array.isArray(meta.tags) ? meta.tags : undefined,
      images: [ meta.coverImage || `/api/og/${lang}/${slug}` ]
    }
  };
}

export async function generateStaticParams() {
  const allPosts = await Promise.all(
    i18n.locales.map(async (locale) => {
      const files = await getFiles(locale);
      return files.map((file: string) => ({
        slug: file.replace(/\.mdx$/, ""),
        lang: locale
      }));
    })
  );

  return allPosts.flat();
}

export default async function Post({ params }: Props) {
  const { slug, lang } = await params;
  const post = await getFileBySlug(lang, slug);

  if (post.notFound) {
    notFound();
  }

  const { content, frontmatter: meta } = post;
  const [ dictionary, posts ] = await Promise.all([ getDictionary(lang), getPublishedPosts(lang) ]);
  const t = dictionary.posts;
  const body = await renderMDX(content, { copy: t.copy,
    copied: t.copied,
    callout: t.callout,
    diagram: t.diagram,
    diagramError: t.diagramError,
    diagramViewer: t.diagramViewer });

  const kicker = meta.category ?? t.article;
  const tags = Array.isArray(meta.tags) ? meta.tags : [];
  const author = meta.author;
  const role = dictionary.introduction.subtitle.trim();
  const url = `${SITE_URL}/${lang}/posts/${slug}`;

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: meta.title,
    description: meta.excerpt,
    datePublished: meta.date,
    inLanguage: lang,
    url,
    mainEntityOfPage: url,
    image: new URL(meta.coverImage || `/api/og/${lang}/${slug}`, SITE_URL).toString(),
    keywords: tags.join(", ") || undefined,
    author: { "@type": "Person",
      name: author?.name ?? AUTHOR_NAME,
      url: `${SITE_URL}/${lang}/about` },
    publisher: { "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL }
  };
  const morePosts = posts.filter((item) => item.slug !== slug).slice(0, MORE_POSTS);

  const breadcrumbItems = [
    { label: dictionary.nav?.blog ?? "Blog",
      href: `/${lang}/posts` },
    { label: meta.title ?? "",
      href: `/${lang}/posts/${slug}` }
  ];

  const avatar = (size: string, text: string) => author?.name && (
    <Avatar className={size}>
      {author.picture && <AvatarImage src={author.picture} alt="" />}
      <AvatarFallback className={text}>{author.name[0]}</AvatarFallback>
    </Avatar>
  );

  return (
    <div className="min-h-screen bg-background pb-20 pt-28">
      <JsonLd data={article} />
      <Wrapper>
        {/* Header: kicker line, headline, deck and byline, InfoWorld-style. */}
        <header className="mx-auto max-w-3xl">
          <Breadcrumb items={breadcrumbItems} />

          <p className="mb-0 mt-8 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider text-primary">{kicker}</span>
            {meta.date && (
              <>
                <span aria-hidden="true">·</span>
                <time dateTime={meta.date}>{formatDate(meta.date, lang, { year: "numeric",
                  month: "short",
                  day: "numeric" })}</time>
              </>
            )}
            {meta.readingTime && (
              <>
                <span aria-hidden="true">·</span>
                <span>{minutes(meta)} {t.minRead}</span>
              </>
            )}
          </p>

          <h1 className="mb-0 mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-5xl sm:leading-[1.1]">
            {meta.title}
          </h1>

          {meta.excerpt && (
            <p className="mb-0 mt-5 font-roboto text-lg leading-normal text-muted-foreground sm:text-xl">{meta.excerpt}</p>
          )}

          {author?.name && (
            <div className="mt-8 flex items-center gap-3 border-y border-border py-4">
              {avatar("h-11 w-11", "text-base")}
              <div className="text-sm leading-snug">
                <p className="m-0 text-foreground">
                  <span className="text-muted-foreground">{t.by} </span>
                  <span className="font-semibold">{author.name}</span>
                </p>
                <p className="m-0 text-muted-foreground">{role}</p>
              </div>
            </div>
          )}
        </header>

        {meta.coverImage && (
          <figure className="mx-auto mb-0 mt-10 max-w-4xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border bg-muted">
              <Image
                src={meta.coverImage}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-cover"
              />
            </div>
            {meta.coverCredit && (
              <figcaption className="mt-2 text-xs text-muted-foreground">
                {t.credit}: {meta.coverCredit}
              </figcaption>
            )}
          </figure>
        )}

        <article className="mx-auto mt-10 max-w-3xl">
          {body}
        </article>

        <footer className="mx-auto mt-14 max-w-3xl space-y-12">
          {tags.length > 0 && (
            <section aria-labelledby="post-topics">
              <h2 id="post-topics" className="mb-3 mt-0 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.topics}</h2>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {tags.map((tag) => (
                  <li key={tag}><Badge variant="outline" className="px-3 py-1 text-sm font-medium">{tag}</Badge></li>
                ))}
              </ul>
            </section>
          )}

          {author?.name && (
            <section aria-labelledby="post-author" className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 sm:flex-row">
              {avatar("h-20 w-20 shrink-0", "text-2xl")}
              <div>
                <h2 id="post-author" className="sr-only">{t.aboutAuthor}</h2>
                <p className="m-0 text-sm text-muted-foreground">
                  {t.by} <span className="text-lg font-semibold text-foreground">{author.name}</span>
                </p>
                <p className="m-0 text-sm text-muted-foreground">{role}</p>
                <ul className="m-0 mt-3 flex list-none gap-1 p-0">
                  {SOCIALS.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mb-0 mt-3 font-roboto text-sm leading-relaxed text-muted-foreground">{dictionary.aboutme.description}</p>
              </div>
            </section>
          )}

          {morePosts.length > 0 && (
            <section aria-labelledby="post-more">
              <h2 id="post-more" className="mb-2 mt-0 text-xl font-bold">{t.moreFromAuthor}</h2>
              <ul className="m-0 list-none divide-y divide-border p-0">
                {morePosts.map((item) => (
                  <li key={item.slug} className="py-4">
                    <p className="m-0 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
                      <span className="font-semibold uppercase tracking-wider text-primary">{item.category ?? t.article}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={item.date}>{formatDate(item.date, lang, { year: "numeric",
                        month: "short",
                        day: "numeric" })}</time>
                      {item.readingTime && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{minutes(item)} {t.minRead}</span>
                        </>
                      )}
                    </p>
                    <Link
                      href={`/${lang}/posts/${item.slug}`}
                      className="mt-1 inline-block rounded-sm text-lg font-semibold leading-snug text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={`/${lang}/posts`}
                className="mt-2 inline-flex items-center gap-2 rounded-sm text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t.allPosts}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </section>
          )}
        </footer>
      </Wrapper>
    </div>
  );
}
