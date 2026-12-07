import { BookOpen, CalendarIcon, Clock } from "lucide-react";
import Link from "next/link";
import React from "react";

import { Badge } from "@components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@components/ui/card";
import { formatDate } from "@lib/utils";
import { Locale } from "@root/i18n-config";

interface CardNoteProps {
  title: string
  slug: string
  date: string
  locale: Locale
  excerpt?: string
  topic?: string
  tags?: string[]
  /** Already localized, e.g. "5 min read". */
  readingTime?: string
  /** Localized "Draft" label; shown only when set. */
  draftLabel?: string
}

export default function CardNote({ title, slug, date, locale, excerpt, topic, tags = [], readingTime, draftLabel }: CardNoteProps) {
  return (
    <Card className="group h-full overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_0_28px_-8px_hsl(var(--primary)/0.5)]">
      <Link href={`/${locale}/notes/${slug}`} className="flex h-full flex-col rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <CardHeader className="p-5 pb-0">
          <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            {date && (
              <span className="flex items-center gap-1">
                <CalendarIcon aria-hidden="true" className="h-4 w-4" />
                <time dateTime={date}>{formatDate(date, locale, { year: "numeric",
                  month: "short",
                  day: "numeric" })}</time>
              </span>
            )}
            {readingTime && (
              <span className="flex items-center gap-1">
                <Clock aria-hidden="true" className="h-4 w-4" />
                {readingTime}
              </span>
            )}
            {draftLabel && <Badge variant="outline">{draftLabel}</Badge>}
          </div>
          {topic && (
            <p className="m-0 mb-1 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-nebula">
              <BookOpen aria-hidden="true" className="h-3.5 w-3.5" />
              {topic}
            </p>
          )}
          <CardTitle className="m-0 text-lg leading-snug transition-colors line-clamp-2 group-hover:text-primary">{title}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col p-5">
          {excerpt && (
            <p className="m-0 flex-1 font-roboto text-sm leading-relaxed text-muted-foreground line-clamp-3">{excerpt}</p>
          )}
          {tags.length > 0 && (
            <ul className="m-0 mt-4 flex list-none flex-wrap gap-1.5 p-0">
              {tags.map((tag) => (
                <li key={tag}><Badge variant="secondary">#{tag}</Badge></li>
              ))}
            </ul>
          )}
        </CardContent>
      </Link>
    </Card>
  );
}
