import Image from "next/image";
import Link from "next/link";
import { Flag } from "@/components/scholarships/Flag";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { buttonClasses } from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n";
import type { UsaSummerDict } from "@/lib/usa-summer";
import { photos } from "./photos";
import { SplitWords } from "./UsaMotion";

/** Photos travelling on the postcard ribbon. */
const RIBBON = [
  photos.santaMonicaPier,
  photos.washingtonSquare,
  photos.route66,
  photos.lifeguard,
  photos.timesSquare,
  photos.goldenGate,
  photos.boardwalk,
  photos.liberty,
  photos.santaMonicaBeach,
  photos.centralPark,
];

/** Ribbon of tilted postcards drifting across the page (paused on hover); decorative. */
export function UsaRibbon() {
  return (
    <div aria-hidden className="group/ribbon overflow-hidden bg-cloud py-16" dir="ltr">
      <div className="flex w-max gap-6 motion-safe:animate-[g4v-marquee_70s_linear_infinite] group-hover/ribbon:[animation-play-state:paused]">
        {[...RIBBON, ...RIBBON].map((p, i) => (
          <figure
            key={i}
            className={`relative w-56 shrink-0 rounded-2xl bg-white p-2 pb-8 shadow-[0_20px_40px_-24px_rgba(11,45,91,0.55)] transition-transform duration-500 hover:z-10 hover:scale-105 hover:rotate-0 md:w-64 keep-light ${i % 2 ? "rotate-[3deg]" : "-rotate-[2deg]"}`}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image src={p.src} alt={p.alt} fill placeholder="blur" sizes="16rem" className="object-cover" />
            </div>
            <Flag code="us" className="absolute bottom-2.5 end-3 h-3 w-4.5" />
          </figure>
        ))}
      </div>
    </div>
  );
}

/** Closing band over the Golden Gate: book a consultation, the disclaimer, then the photo credits. */
export function UsaFinalCta({ lang, t, credits }: { lang: Locale; t: UsaSummerDict["cta"]; credits: string }) {
  return (
    <section aria-labelledby="usa-cta-title" className="relative isolate overflow-hidden bg-midnight">
      <Image src={photos.goldenGate.src} alt={photos.goldenGate.alt} fill placeholder="blur" sizes="100vw" className="g4v-kenburns -z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-midnight/85 via-midnight/55 to-midnight/90" />
      <div className="container-brand flex min-h-[70svh] flex-col items-center justify-center py-24 text-center">
        <div className="max-w-3xl">
          <Reveal y={20}>
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-xl keep-light motion-safe:animate-bounce">
              <Flag code="us" className="h-6 w-8" />
            </span>
          </Reveal>
          <div id="usa-cta-title">
            <SplitWords text={t.title} className="mt-6 text-3xl font-extrabold leading-tight text-white md:text-5xl" />
          </div>
          <Reveal delay={0.2}>
            <span className="relative mt-10 inline-flex">
              <span aria-hidden className="absolute inset-0 rounded-full bg-gold/60 motion-safe:animate-ping" />
              <Link href={`/${lang}/apply`} className={buttonClasses("gold", "relative !px-9 !py-5 text-base uppercase tracking-wider rtl:tracking-normal")}>
                {t.button}
                <Icon name="arrow" className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
            </span>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mx-auto mt-10 max-w-2xl text-sm italic leading-relaxed text-white/80 md:text-base">{t.disclaimer}</p>
          </Reveal>
        </div>
      </div>
      <p className="container-brand pb-6 text-center text-[0.65rem] leading-relaxed text-white/50">
        {credits} :{" "}
        {Object.values(photos).map((p, i) => (
          <span key={p.credit.url}>
            {i > 0 && " · "}
            <a href={p.credit.url} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
              {p.credit.author} ({p.credit.license})
            </a>
          </span>
        ))}{" "}
        — Wikimedia Commons
      </p>
    </section>
  );
}
