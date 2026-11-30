import type { Metadata } from "next";
import { getDictionary } from "./content";
import type { Locale } from "./i18n";
import { buildAlternates } from "./seo";

type Image = { url: string; width?: number; height?: number; alt?: string };

const LOGO: Image = { url: "/assets/go4visa-logo.jpg", width: 1280, height: 1133, alt: "Go4Visa logo" };

/**
 * SEO for one page: canonical address, hreflang links, and the same title and description for
 * Open Graph and X (Twitter) cards. Next.js replaces (does not merge) `openGraph` and `twitter`
 * from the layout, so every page sets both in full here.
 */
export function pageMetadata({
  lang,
  path,
  title,
  description,
  images = [LOGO],
  type = "website",
}: {
  lang: Locale;
  /** Path without the language prefix, e.g. "/apply" ("" for the home page). */
  path: string;
  title: string;
  description: string;
  images?: Image[];
  type?: "website" | "article";
}): Metadata {
  const alternates = buildAlternates(lang, path);
  const shareTitle = path ? `${title} · Go4Visa` : title;
  return {
    title,
    description,
    alternates,
    openGraph: {
      type,
      siteName: "Go4Visa",
      url: alternates.canonical,
      title: shareTitle,
      description,
      locale: getDictionary(lang).meta.ogLocale,
      images,
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: images.map((i) => i.url) },
  };
}
