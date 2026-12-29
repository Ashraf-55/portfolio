import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import type { Content } from "@/content";

// Vercel gives its own public address at build time; NEXT_PUBLIC_SITE_URL overrides it for a custom domain.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3000");

export function metadataFor(c: Content): Metadata {
  const path = c.lang === "ar" ? "/" : "/en/";
  return {
    metadataBase: new URL(site),
    title: c.meta.title,
    description: c.meta.description,
    alternates: { canonical: path, languages: { ar: "/", en: "/en/", "x-default": "/" } },
    openGraph: {
      type: "website",
      url: path,
      title: c.meta.title,
      description: c.meta.description,
      locale: c.lang === "ar" ? "ar_EG" : "en_US",
      images: [{ url: `/og-${c.lang}.png`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
    icons: { icon: "/icon.svg" },
  };
}

export const viewport: Viewport = { themeColor: "#1f5fd6" };

export function Shell({ c, children }: { c: Content; children: ReactNode }) {
  const script = c.lang === "ar" ? "arabic" : "latin";
  return (
    <html lang={c.lang} dir={c.dir}>
      <head>
        <link rel="preload" href={`/fonts/handjet-${script}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href={`/fonts/alexandria-${script}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
