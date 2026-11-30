// The site data in one language. English is the base data.
// Finnish and Turkish texts come from data/translations/.

import type { Lang } from "@/i18n/config";
import { projects, type Project } from "./projects";
import { services, stats, process, type Service } from "./services";
import { serviceExtras } from "./serviceCards";
import { team } from "./team";
import fi from "./translations/fi";
import tr from "./translations/tr";
import type { DataText, ProjectSlug, ServiceSlug } from "./translations/types";

const texts: Record<Exclude<Lang, "en">, DataText> = { fi, tr };

export function getProjects(lang: Lang): Project[] {
  if (lang === "en") return projects;
  const t = texts[lang].projects;
  return projects.map((p) => ({ ...p, ...t[p.slug as ProjectSlug] }));
}

export function getServices(lang: Lang): Service[] {
  if (lang === "en") return services;
  const t = texts[lang].services;
  return services.map((s) => {
    const { short, lead, cards, ...text } = t[s.slug as ServiceSlug];
    return { ...s, ...text };
  });
}

export function getServiceExtras(lang: Lang): typeof serviceExtras {
  if (lang === "en") return serviceExtras;
  const t = texts[lang].services;
  return Object.fromEntries(
    Object.entries(serviceExtras).map(([slug, extra]) => {
      const { short, lead, cards } = t[slug as ServiceSlug];
      return [slug, { ...extra, short, lead, cards }];
    })
  );
}

export function getStats(lang: Lang) {
  if (lang === "en") return stats;
  return stats.map((s, i) => ({ ...s, label: texts[lang].stats[i] }));
}

export function getProcess(lang: Lang) {
  if (lang === "en") return process;
  return process.map((p, i) => ({ ...p, ...texts[lang].process[i] }));
}

export function getTeam(lang: Lang) {
  if (lang === "en") return team;
  return team.map((m, i) => ({ ...m, ...texts[lang].team[i] }));
}
