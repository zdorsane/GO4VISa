import { defaultLocale, locales, type Locale } from "./i18n";

/**
 * Official address of the site, with www. Every absolute URL (canonical, hreflang, Open Graph,
 * sitemap, robots, JSON-LD) is built from it. go4visa.net (no www) is redirected here by Vercel
 * (Settings → Domains), go4visa.vercel.app by next.config.ts.
 */
export const SITE_URL = "https://www.go4visa.net";

/** Absolute URL of a path on the site, e.g. "/en/faq". */
export function absoluteUrl(path = "") {
  return `${SITE_URL}${path}`;
}

/** Page URL in each language, path without the language prefix (e.g. "/faq", "" for the home page). */
export function languageUrls(path = "") {
  return Object.fromEntries(locales.map((l) => [l, absoluteUrl(`/${l}${path}`)])) as Record<Locale, string>;
}

/** canonical + hreflang (en, fr, ar, x-default = en) for one page, as absolute URLs. */
export function buildAlternates(locale: Locale, path = "") {
  const languages = languageUrls(path);
  return {
    canonical: languages[locale],
    languages: { ...languages, "x-default": languages[defaultLocale] },
  };
}
