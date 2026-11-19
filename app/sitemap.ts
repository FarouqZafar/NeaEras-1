import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { href, langs } from "@/i18n/config";

const base = "https://neaeras.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/work",
    "/about",
    "/contact",
    ...projects.map((p) => `/work/${p.slug}`),
    ...services.map((s) => `/services/${s.slug}`),
  ];
  const url = (lang: (typeof langs)[number], path: string) =>
    `${base}${href(lang, path)}`.replace(/\/$/, "");

  return paths.flatMap((path) =>
    langs.map((lang) => ({
      url: url(lang, path),
      alternates: {
        languages: Object.fromEntries(langs.map((l) => [l, url(l, path)])),
      },
    }))
  );
}
