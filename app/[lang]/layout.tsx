import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Inter,
  Space_Mono,
} from "next/font/google";
import "../globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ViewCursor from "@/components/ViewCursor";
import SmoothScroll from "@/components/SmoothScroll";
import { alternates, href, isLang, langs } from "@/i18n/config";
import { getDict } from "@/i18n";

// "latin-ext" holds the Turkish letters (ğ, ş, ı, İ).
const display = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
});

const serif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  variable: "--font-serif",
  weight: "400",
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

const spaceMono = Space_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-space-mono",
  weight: ["400", "700"],
});

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Metadata {
  if (!isLang(params.lang)) return {};
  const t = getDict(params.lang);
  return {
    title: t.meta.title,
    description: t.meta.description,
    metadataBase: new URL("https://neaeras.com"),
    alternates: alternates(params.lang, "/"),
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      url: href(params.lang, "/"),
      siteName: "NeaEras",
      type: "website",
      locale: t.meta.ogLocale,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
  };
}

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;
  const t = getDict(lang);

  return (
    <html
      lang={lang}
      className={`${display.variable} ${serif.variable} ${inter.variable} ${spaceMono.variable}`}
    >
      <body className="font-sans bg-paper text-ink min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-16 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-black"
        >
          {t.skip}
        </a>
        <Nav lang={lang} t={t.nav} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <SmoothScroll />
        <ViewCursor label={t.featured.view} />
      </body>
    </html>
  );
}
