import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

const base = "https://neaeras.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/work",
    "/about",
    "/contact",
    ...projects.map((p) => `/work/${p.slug}`),
    ...services.map((s) => `/services/${s.slug}`),
  ].map((path) => ({ url: `${base}${path}` }));
}
