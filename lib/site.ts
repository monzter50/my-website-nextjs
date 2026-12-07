import { i18n, type Locale } from "@root/i18n-config";

/** Production origin; Vercel redirects the apex and other hosts here. */
export const SITE_URL = "https://www.monstercodes.dev";
export const SITE_NAME = "Monster Codes";
export const AUTHOR_NAME = "Jose Antonio Gonzalez Castro";

/** `/<locale><path>` for every locale, plus x-default. */
export function localeUrls(path = "") {
  const languages: Record<string, string> = Object.fromEntries(i18n.locales.map((locale) => [ locale, `/${locale}${path}` ]));
  languages["x-default"] = `/${i18n.defaultLocale}${path}`;
  return languages;
}

/** Canonical URL and hreflang links for a page that exists in every locale ("" is home). */
export function localeAlternates(lang: Locale, path = "") {
  return { canonical: `/${lang}${path}`,
    languages: localeUrls(path) };
}
