import Link from "next/link";
import { site, whatsappHref, type Dict } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { LogoSymbol, Wordmark } from "./brand/Logo";
import { CurrentYear } from "./ui/CurrentYear";
import { Icon, type IconName } from "./ui/Icon";

const roundLink =
  "flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-mist ring-1 ring-white/15 transition-colors hover:bg-gold hover:text-midnight hover:ring-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

/**
 * Compact footer: brand, the main pages and contact on one band (stacked and centred
 * on phones), then a slim legal bar.
 */
export function Footer({
  lang,
  t,
  ui,
  nav,
}: {
  lang: Locale;
  t: Dict["footer"];
  ui: Dict["ui"];
  nav: Dict["nav"];
}) {
  const whatsapp = whatsappHref();
  const links = [...nav.pages, ...nav.sections.filter((s) => s.path === "#contact")];
  const channels: { name: string; href: string; icon: IconName; title: string }[] = [
    ...(whatsapp ? [{ name: "WhatsApp", href: whatsapp, icon: "whatsapp" as const, title: `WhatsApp ${site.whatsappDisplay}` }] : []),
    ...site.socials
      .filter((s) => s.href)
      .map((s) => ({ name: s.name, href: s.href, icon: s.name.toLowerCase() as IconName, title: `${s.name} ${s.handle}`.trim() })),
  ];

  return (
    <footer className="relative bg-midnight text-mist">
      <div aria-hidden className="h-px bg-linear-to-r from-transparent via-gold/60 to-transparent" />

      {/* phones: stacked and centred · md: brand + contact, links underneath · xl: one line */}
      <div className="container-brand flex flex-col items-center gap-6 py-8 text-center md:grid md:grid-cols-[auto_auto] md:items-center md:justify-between md:gap-x-10 md:gap-y-5 md:text-start xl:grid-cols-[auto_1fr_auto] xl:py-9">
        <div className="flex flex-col items-center gap-1.5 md:items-start">
          <Link href={`/${lang}`} aria-label={ui.homeLabel} className="inline-flex items-center gap-2.5">
            <LogoSymbol variant="white" className="h-9 w-auto" />
            <Wordmark variant="white" className="text-xl" />
          </Link>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold rtl:tracking-normal">{site.tagline}</p>
        </div>

        <nav aria-label={t.footerNav} className="md:col-span-2 md:row-start-2 xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:justify-self-center">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm md:justify-start xl:flex-nowrap xl:whitespace-nowrap">
            {links.map((n) => (
              <li key={n.path}>
                <Link href={`/${lang}${n.path}`} className="transition-colors hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul aria-label={t.contact} className="flex flex-wrap items-center justify-center gap-2 md:col-start-2 md:row-start-1 md:flex-nowrap md:justify-self-end xl:col-start-3">
          <li>
            <a
              href={`mailto:${site.contactEmail}`}
              className="flex h-9 items-center gap-2 rounded-full bg-white/5 pe-4 ps-3 text-sm text-mist ring-1 ring-white/15 transition-colors hover:bg-gold hover:text-midnight hover:ring-gold"
            >
              <Icon name="mail" className="h-4 w-4 shrink-0" />
              <span dir="ltr">{site.contactEmail}</span>
            </a>
          </li>
          {channels.map((c) => (
            <li key={c.name}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`${t.socialOn} ${c.name}`} title={c.title} className={roundLink}>
                <Icon name={c.icon} className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-white/10">
        <div className="container-brand flex flex-col items-center gap-1.5 py-4 text-center text-[0.7rem] leading-relaxed text-mist/75 md:flex-row md:flex-wrap md:justify-between md:gap-x-6 md:text-start">
          <p>
            © <CurrentYear /> Go4Visa · {site.owner}, {t.owner} · {t.kind} · {t.notAffiliated}.
          </p>
          <nav aria-label={t.legalNav} className="flex gap-4">
            <Link href={`/${lang}/privacy`} className="transition-colors hover:text-gold">
              {t.privacy}
            </Link>
            <Link href={`/${lang}/terms`} className="transition-colors hover:text-gold">
              {t.terms}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
