import type { Metadata } from "next";
import { getDictionary } from "./content";
import type { Locale } from "./i18n";
import { buildAlternates } from "./seo";

type Image = { url: string; width?: number; height?: number; alt?: string };

// 1200×630 share card (logo + tagline), the size Facebook, LinkedIn, WhatsApp and X expect
const SHARE_IMAGE: Image = { url: "/assets/go4visa-og.png", width: 1200, height: 630, alt: "Go4Visa · Dream · Study · Go Further" };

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
  images = [SHARE_IMAGE],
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
