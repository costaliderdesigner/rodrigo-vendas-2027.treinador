import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { site } from "@/config/site";
import Analytics from "@/components/Analytics";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.seo.title,
  description: site.seo.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", url: "/", siteName: site.nome, title: site.seo.title, description: site.seo.description },
  twitter: { card: "summary_large_image" },
  robots: site.rascunho ? { index: false, follow: false } : { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#0a0a0b", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
