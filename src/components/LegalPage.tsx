import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { getDictionary } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { getLegalDoc, updated, type LegalKind } from "@/lib/legal";
import { formatDate } from "@/lib/platform-i18n";

/** Privacy Policy or Terms of Service: page header, numbered sections, link to the other text. */
export function LegalPage({ lang, kind }: { lang: Locale; kind: LegalKind }) {
  const doc = getLegalDoc(kind, lang);
  const footer = getDictionary(lang).footer;
  const other: LegalKind = kind === "privacy" ? "terms" : "privacy";

  return (
    <>
      <PageHeader id="legal-title" eyebrow="Go4Visa" title={doc.title} lead={`${doc.updatedLabel}: ${formatDate(updated, lang)}`} />
      <article aria-labelledby="legal-title" className="relative z-10 -mt-12 pb-20">
        <div className="container-brand max-w-3xl rounded-brand-lg bg-white p-6 shadow-[0_30px_60px_-30px_rgba(11,45,91,0.35)] ring-1 ring-line md:p-10">
          <p className="text-base leading-relaxed text-midnight">{doc.intro}</p>
          <ol className="mt-8 space-y-8">
            {doc.sections.map((s, i) => (
              <li key={s.title}>
                <h2 className="flex items-baseline gap-3 text-lg font-semibold text-midnight md:text-xl">
                  <span className="text-sm font-bold text-ocean">{String(i + 1).padStart(2, "0")}</span>{" "}
                  {s.title}
                </h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="mt-3 text-sm leading-relaxed text-slate md:text-base">
                    {p}
                  </p>
                ))}
              </li>
            ))}
          </ol>
          <p className="mt-10 border-t border-line pt-6 text-sm">
            <Link href={`/${lang}/${other}`} className="font-semibold text-ocean underline-offset-2 hover:underline">
              {other === "privacy" ? footer.privacy : footer.terms}
            </Link>
          </p>
        </div>
      </article>
    </>
  );
}
