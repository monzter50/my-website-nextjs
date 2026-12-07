import { renderOgImage } from "@lib/og";
import { getDictionary } from "@root/get-dictionary";
import { i18n, Locale } from "@root/i18n-config";

export const size = { width: 1200,
  height: 630 };
export const contentType = "image/png";
export const alt = "Monster Codes";

export function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

/** Default social preview for every page that doesn't define its own. */
export default async function Image({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  return renderOgImage({
    title: dictionary.introduction.title,
    kicker: dictionary.introduction.eyebrow,
    footer: dictionary.introduction.subtitle.trim()
  });
}
