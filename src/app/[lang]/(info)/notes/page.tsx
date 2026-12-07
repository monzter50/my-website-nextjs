import { NotebookPen } from "lucide-react";
import type { Metadata } from "next";
import React from "react";

import { CardNote } from "@components/Surfaces";
import PageLayout from "@components/Surfaces/PageLayout";
import { getNotes } from "@lib/notes";
import { getDictionary } from "@root/get-dictionary";
import { Locale } from "@root/i18n-config";

export type PageProps = {
  params: Promise<{
    lang: Locale
  }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return {
    title: `${dictionary.notes.title} | Monster Codes`,
    description: dictionary.notes.description,
    // Notes are personal and unlinked from the site: reachable by URL only, never indexed.
    robots: { index: false,
      follow: false }
  };
}

export default async function NotesPage({ params }: PageProps) {
  const { lang } = await params;
  const [ dictionary, notes ] = await Promise.all([ getDictionary(lang), getNotes(lang) ]);
  const t = dictionary.notes;
  const breadcrumbItems = [ {
    label: dictionary.nav.notes,
    href: `/${lang}/notes`
  } ];

  return (
    <PageLayout
      title={t.title}
      breadcrumbItems={breadcrumbItems}
      meta={<p className="mb-0 mt-4 max-w-2xl font-roboto text-lg leading-relaxed text-muted-foreground">{t.description}</p>}
    >
      {notes.length === 0
        ? (
          <p className="m-0 flex items-center gap-2 rounded-xl border border-dashed border-border p-6 text-muted-foreground">
            <NotebookPen aria-hidden="true" className="h-5 w-5 text-primary" />
            {t.empty}
          </p>
        )
        : (
          <div className="grid gap-4 md:grid-cols-2">
            {notes.map((note) => (
              <CardNote
                key={note.slug}
                title={note.title}
                slug={note.slug}
                date={note.date}
                locale={lang}
                excerpt={note.excerpt}
                topic={note.topic}
                tags={note.tags}
                readingTime={note.readingTime && `${Math.max(1, Math.round(note.readingTime.minutes))} ${dictionary.posts.minRead}`}
                draftLabel={note.published ? undefined : t.draft}
              />
            ))}
          </div>
        )}
    </PageLayout>
  );
}
