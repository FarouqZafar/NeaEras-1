import type { Project } from "@/data/projects";
import type { FAQ } from "@/data/services";
import type { ServiceCard } from "@/data/serviceCards";

export type ProjectSlug =
  | "pullokiska"
  | "kello-kellari"
  | "sonia-spa-wellness"
  | "hilot-by-jembrao"
  | "ringlink"
  | "snacky"
  | "kellin-kynnet"
  | "cavemans-burger"
  | "blackstone"
  | "ansari-group"
  | "wecontrol";

export type ServiceSlug =
  | "web-design-development"
  | "mobile-apps"
  | "brand-visual-identity"
  | "enterprise-systems";

/** The project texts that change with the language. */
export type ProjectText = Pick<
  Project,
  | "category"
  | "description"
  | "caption"
  | "headline"
  | "statement"
  | "challenge"
  | "solution"
  | "solutionPoints"
  | "impact"
>;

/** The service texts that change with the language. */
export type ServiceText = {
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  whereItFits: string[];
  whatYoullHave: string[];
  faq: FAQ[];
  /** Short tab name, from data/serviceCards.ts */
  short: string;
  lead: string;
  cards: ServiceCard[];
};

/** One language of all data texts. Lists keep the same order as the English data. */
export type DataText = {
  projects: Record<ProjectSlug, ProjectText>;
  services: Record<ServiceSlug, ServiceText>;
  /** Labels for the 4 numbers in data/services.ts `stats`. */
  stats: string[];
  /** The 4 steps in data/services.ts `process`. */
  process: { title: string; description: string }[];
  /** The 2 people in data/team.ts, same order. */
  team: { role: string; bio: string }[];
};
