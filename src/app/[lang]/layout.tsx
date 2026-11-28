import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { getDictionary, site } from "@/lib/content";
import { hasLocale, isRtl, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { THEME_SCRIPT } from "@/components/ThemeToggle";
import "../globals.css";

// Generic search terms only: no programme, sponsor or organisation names.
const KEYWORDS = {
  en: ["study abroad Algeria", "scholarships for Algerian students", "international opportunities for students", "educational consultancy"],
  fr: ["étudier à l'étranger Algérie", "bourses pour étudiants algériens", "opportunités internationales pour étudiants", "conseil en éducation"],
  ar: ["الدراسة في الخارج الجزائر", "منح دراسية للطلاب الجزائريين", "فرص دولية للطلبة", "استشارات تعليمية"],
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Defaults for every page (and the home page's own metadata). */
export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).meta;
  const home = pageMetadata({ lang, path: "", title: t.title, description: t.description });
  return {
    ...home,
    metadataBase: new URL(site.url),
    title: { default: t.title, template: "%s · Go4Visa" },
    keywords: ["Go4Visa", ...KEYWORDS[lang]],
    openGraph: {
      ...home.openGraph,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => getDictionary(l).meta.ogLocale),
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0B2D5B",
};

// Arabic is right-to-left: components use logical properties (ms/me, ps/pe,
// start/end) so layouts mirror correctly.
export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html
      lang={lang}
      dir={isRtl(lang) ? "rtl" : "ltr"}
      className="antialiased"
      suppressHydrationWarning
    >
      <head>
        {/* fonts are self-hosted (see globals.css); preload the ones this language needs first */}
        <link rel="preload" href="/fonts/montserrat-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        {isRtl(lang) && <link rel="preload" href="/fonts/cairo-arabic.woff2" as="font" type="font/woff2" crossOrigin="" />}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <ScrollProgress />
        <Navbar lang={lang} ui={t.ui} nav={t.nav} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer lang={lang} t={t.footer} ui={t.ui} nav={t.nav} />
      </body>
    </html>
  );
}
