import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: { default: "Back-office", template: "%s · Go4Visa admin" },
  robots: { index: false, follow: false },
};

/** Root layout of the back-office: separate from the public site, French, light theme, never indexed. */
export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full bg-cloud text-ink">{children}</body>
    </html>
  );
}
