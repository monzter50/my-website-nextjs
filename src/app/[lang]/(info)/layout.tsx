import type { Metadata } from "next";
import React from "react";

import { SITE_NAME, SITE_URL } from "@lib/site";
import { getDictionary } from "@root/get-dictionary";
import { i18n, Locale } from "@root/i18n-config";

import RootDocument from "../root-document";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: "Jose Gonzalez Castro — Software Engineer",
  openGraph: { siteName: SITE_NAME },
  twitter: { card: "summary_large_image" }
};

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode
  // Next types dynamic segments as string; middleware guarantees a supported locale here.
  params: Promise<{
    lang: string
  }>
}>) {
  const lang = (await params).lang as Locale;
  const dictionary = await getDictionary(lang);

  return <RootDocument lang={lang} dictionary={dictionary}>{children}</RootDocument>;
}
