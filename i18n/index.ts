import en, { type Dict } from "./en";
import fi from "./fi";
import tr from "./tr";
import type { Lang } from "./config";

const dicts: Record<Lang, Dict> = { en, fi, tr };

export function getDict(lang: Lang): Dict {
  return dicts[lang];
}

export type { Dict };
