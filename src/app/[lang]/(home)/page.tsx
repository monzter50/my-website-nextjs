import type { Metadata } from "next";
import React from "react";

import AboutMe from "@components/common/home/aboutme";
import Blog from "@components/common/home/blog";
import Header from "@components/Header";
import Wrapper from "@components/Surfaces/Wrapper";
import { getPublishedPosts } from "@lib/mdx";
import { localeAlternates } from "@lib/site";
import { getDictionary } from "@root/get-dictionary";
import { Locale } from "@root/i18n-config";

/** Latest posts on the home page (two rows of the card grid). */
const HOME_POSTS = 6;

export type PageProps = {
  params: Promise<{
    lang: Locale
  }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
    
  return {
    alternates: localeAlternates(lang),
    title: dictionary.introduction.title,
    description: dictionary.aboutme.description,
  };
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  const locale = lang;
  const posts = (await getPublishedPosts(locale)).slice(0, HOME_POSTS);
  return (
    <div className={"flex flex-col min-h-screen"}>
      <Header />
      <Wrapper>
        <Blog posts={posts} locale={locale} />
        <AboutMe locale={locale} />
      </Wrapper>
    </div>
  );
}
