import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Steps } from "@/components/Steps";
import { PageCta } from "@/components/PageCta";
import { JourneyHero } from "@/components/JourneyHero";
import { Icon } from "@/components/ui/Icon";
import { getDictionary } from "@/lib/content";
import { hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/how-it-works">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).pages.howItWorks;
  return pageMetadata({ lang, path: "/how-it-works", title: t.metaTitle, description: t.metaDescription });
}

/** Hero, the student journey step by step, the booking call to action, then the disclaimer. */
export default async function HowItWorksPage({ params }: PageProps<"/[lang]/how-it-works">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <JourneyHero lang={lang} t={t.pages.howItWorks} steps={t.steps.items} />
      <Steps t={t.steps} />
      <PageCta lang={lang} t={t.pages.howItWorks.cta} start={t.pages.howItWorks.book} />
      <aside className="border-t border-line bg-cloud py-6">
        <p className="container-brand flex items-start justify-center gap-2 text-center text-sm text-slate">
          <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-ocean" />
          {t.pages.howItWorks.disclaimer}
        </p>
      </aside>
    </>
  );
}
