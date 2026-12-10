import { ArrowLeft, BookOpen, CalendarIcon, Clock } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import renderMDX from "@components/MDX/custom-mdx";
import PageLayout from "@components/Surfaces/PageLayout";
import { Badge } from "@components/ui/badge";
import { getNoteBySlug, getNotes } from "@lib/notes";
import { formatDate } from "@lib/utils";
import { getDictionary } from "@root/get-dictionary";
import { i18n, Locale } from "@root/i18n-config";

interface Props {
  params: Promise<{
    slug: string
    lang: Locale
  }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang } = await params;
  const note = await getNoteBySlug(lang, slug);
  if (note.notFound) {
    return { title: "Not Found | Monster Codes" };
  }
  const meta = note.frontmatter;

  return {
    title: `${meta.title} | Monster Codes`,
    description: meta.excerpt ?? "",
    // Notes are personal and unlinked from the site: reachable by URL only, never indexed.
    robots: { index: false,
      follow: false },
    openGraph: {
      title: meta.title,
      description: meta.excerpt ?? "",
      type: "article",
      publishedTime: meta.date,
      tags: meta.tags
    }
  };
}

export async function generateStaticParams() {
  const all = await Promise.all(
    i18n.locales.map(async (locale) => {
      const notes = await getNotes(locale);
      return notes.map((note) => ({ slug: note.slug,
        lang: locale }));
    })
  );

  return all.flat();
}

export default async function Note({ params }: Props) {
  const { slug, lang } = await params;
  const note = await getNoteBySlug(lang, slug);

  if (note.notFound) {
    notFound();
  }

  const { content, frontmatter: meta } = note;
  const dictionary = await getDictionary(lang);
  const t = dictionary.notes;
  const body = await renderMDX(content, { copy: dictionary.posts.copy,
    copied: dictionary.posts.copied,
    callout: dictionary.posts.callout,
    diagram: dictionary.posts.diagram,
    diagramError: dictionary.posts.diagramError,
    diagramViewer: dictionary.posts.diagramViewer });

  const breadcrumbItems = [
    { label: dictionary.nav.notes,
      href: `/${lang}/notes` },
    { label: meta.title,
      href: `/${lang}/notes/${slug}` }
  ];

  const header = (
    <div className="mt-4 max-w-3xl">
      {meta.excerpt && (
        <p className="mb-5 mt-0 font-roboto text-lg leading-relaxed text-muted-foreground">{meta.excerpt}</p>
      )}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
        {meta.topic && (
          <span className="flex items-center gap-1.5 font-medium text-nebula">
            <BookOpen aria-hidden="true" className="h-4 w-4" />
            <span className="sr-only">{t.topic}: </span>
            {meta.topic}
          </span>
        )}
        {meta.date && (
          <span className="flex items-center gap-1.5">
            <CalendarIcon aria-hidden="true" className="h-4 w-4" />
            <time dateTime={meta.date}>{formatDate(meta.date, lang)}</time>
          </span>
        )}
        {meta.readingTime && (
          <span className="flex items-center gap-1.5">
            <Clock aria-hidden="true" className="h-4 w-4" />
            {Math.max(1, Math.round(meta.readingTime.minutes))} {dictionary.posts.minRead}
          </span>
        )}
        {!meta.published && <Badge variant="outline">{t.draft}</Badge>}
      </div>
      {meta.tags && meta.tags.length > 0 && (
        <ul aria-label={t.tags} className="m-0 mt-4 flex list-none flex-wrap gap-1.5 p-0">
          {meta.tags.map((tag) => (
            <li key={tag}><Badge variant="secondary">#{tag}</Badge></li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <PageLayout
      title={meta.title}
      breadcrumbItems={breadcrumbItems}
      meta={header}
    >
      <article className="mx-auto max-w-3xl">
        {body}
      </article>

      <nav aria-label={t.title} className="mx-auto mt-16 max-w-3xl border-t border-border pt-8">
        <Link
          href={`/${lang}/notes`}
          className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          {t.back}
        </Link>
      </nav>
    </PageLayout>
  );
}
