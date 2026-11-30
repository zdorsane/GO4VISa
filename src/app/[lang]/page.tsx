import { notFound } from "next/navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Gallery } from "@/components/Gallery";
import { Feedback } from "@/components/Feedback";
import { FounderContact } from "@/components/FounderContact";
import { FloatingCta } from "@/components/FloatingCta";
import { getDictionary } from "@/lib/content";
import { getFeedback, getVisas } from "@/lib/feedback";
import { getPhotos } from "@/lib/gallery";
import { hasLocale } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <Hero lang={lang} t={t.hero} />
      <About lang={lang} t={t.about} />
      <Services lang={lang} t={t.services} />
      <Feedback lang={lang} t={t.feedback} viewer={t.gallery} items={getFeedback(lang)} visas={getVisas(lang)} consent={t.consent} />
      <Gallery lang={lang} t={t.gallery} start={t.ui.getStarted} photos={getPhotos(lang)} />
      <FounderContact
        lang={lang}
        founder={t.founder}
        contact={t.contact}
      />
      <FloatingCta lang={lang} t={t.floatingCta} />
    </>
  );
}
