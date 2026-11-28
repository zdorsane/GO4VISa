import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UsaHero } from "@/components/usa/UsaHero";
import { UsaGallery } from "@/components/usa/UsaGallery";
import { UsaFinalCta, UsaRibbon } from "@/components/usa/UsaSections";
import { photos } from "@/components/usa/photos";
import { hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getUsaSummerDict } from "@/lib/usa-summer";

export async function generateMetadata({ params }: PageProps<"/[lang]/usa-summer-experience">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getUsaSummerDict(lang);
  const { src, alt } = photos.nycSunset;
  return pageMetadata({
    lang,
    path: "/usa-summer-experience",
    title: t.metaTitle,
    description: t.metaDescription,
    images: [{ url: src.src, width: src.width, height: src.height, alt }],
  });
}

/** Summer programmes in the United States: the client's text, the summer in pictures, then booking. */
export default async function UsaSummerPage({ params }: PageProps<"/[lang]/usa-summer-experience">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getUsaSummerDict(lang);

  return (
    <>
      <UsaHero lang={lang} t={t.hero} />
      <UsaGallery t={t.gallery} />
      <UsaRibbon />
      <UsaFinalCta lang={lang} t={t.cta} credits={t.credits} />
    </>
  );
}
