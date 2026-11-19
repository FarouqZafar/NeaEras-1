export const langs = ["en", "fi", "tr"] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = "en";

export const langNames: Record<Lang, string> = {
  en: "English",
  fi: "Suomi",
  tr: "Türkçe",
};

export function isLang(value: string | undefined): value is Lang {
  return langs.includes(value as Lang);
}

/** English has no prefix. Finnish is under /fi and Turkish is under /tr. */
export function href(lang: Lang, path: string): string {
  if (lang === defaultLang) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/** Remove the language prefix from a path. "/fi/work" becomes "/work". */
export function stripLang(pathname: string): string {
  const parts = pathname.split("/");
  if (isLang(parts[1])) parts.splice(1, 1);
  const path = parts.join("/");
  return path === "" ? "/" : path;
}

/** Links to the same page in each language, for search engines. */
export function alternates(lang: Lang, path: string) {
  return {
    canonical: href(lang, path),
    languages: {
      en: href("en", path),
      fi: href("fi", path),
      tr: href("tr", path),
      "x-default": href("en", path),
    },
  };
}
