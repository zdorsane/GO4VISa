import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { getDictionary, site } from "@/lib/content";
import { hasLocale, isRtl, locales, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl, SITE_URL } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { THEME_SCRIPT } from "@/components/ThemeToggle";
import "../globals.css";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** Organization + WebSite structured data, on every page of the language. */
function siteJsonLd(lang: Locale) {
  const telephone = `+${site.whatsapp}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: site.name,
        url: SITE_URL,
        logo: absoluteUrl("/assets/go4visa-logo.jpg"),
        description: getDictionary(lang).meta.description,
        email: site.contactEmail,
        telephone,
        areaServed: "DZ",
        address: { "@type": "PostalAddress", addressCountry: "DZ" },
        founder: { "@type": "Person", name: site.owner },
        sameAs: site.socials.filter((s) => s.href).map((s) => s.href),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          email: site.contactEmail,
          telephone,
          availableLanguage: ["English", "French", "Arabic"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: site.name,
        url: SITE_URL,
        inLanguage: lang,
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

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
    metadataBase: new URL(SITE_URL),
    title: { default: t.title, template: "%s · Go4Visa" },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd(lang)).replace(/</g, "\\u003c") }}
        />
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
