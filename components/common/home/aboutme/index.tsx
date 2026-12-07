"use client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React, { useContext } from "react";

import Section from "@components/Surfaces/Section";
import { Button } from "@components/ui/button";
import { Locale } from "@root/i18n-config";
import { LocaleContext, Dictionary } from "@root/src/provider/LocaleProvider";

/** Short "about me" on the home page; the full résumé lives on /about. */
export default function AboutMe({ locale }: { locale: Locale }) {
  const localeContext = useContext(LocaleContext);
  const t: Dictionary = localeContext?.state || {};

  return (
    <Section id="aboutme" title={t?.aboutme?.title}>
      <p className="m-0 max-w-3xl font-roboto text-lg leading-relaxed text-muted-foreground">{t?.aboutme?.description}</p>
      <Button asChild variant="outline" className="mt-6">
        <Link href={`/${locale}/about`}>
          {t?.aboutme?.more}
          <ArrowRight aria-hidden="true" />
        </Link>
      </Button>
    </Section>
  );
}
