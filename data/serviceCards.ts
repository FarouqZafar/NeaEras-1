// DRAFT copy for the home page services section. Review before publishing.

export type ServiceCard = { title: string; text: string };

export const serviceExtras: Record<
  string,
  { short: string; lead: string; image: string | null; cards: ServiceCard[] }
> = {
  "web-design-development": {
    short: "Web Design",
    lead: "Fast, distinctive websites that are easy to run.",
    image: "/work/kellin-kynnet/01.jpg",
    cards: [
      { title: "UX / UI Design", text: "Clear, user-first design that carries your brand through every page." },
      { title: "Next.js & Astro", text: "Builds tuned for Core Web Vitals, so the site stays fast on a phone." },
      { title: "Content & CMS", text: "Editorial content models with MDX, Sanity or a headless CMS." },
      { title: "Forms & Email", text: "Forms, newsletter and transactional email with Resend and Zoho." },
      { title: "SEO & Analytics", text: "Sitemap, metadata and analytics set up from the first deploy." },
    ],
  },
  "mobile-apps": {
    short: "Mobile Apps",
    lead: "iOS and Android apps, from first screen to store review.",
    image: "/work/cavemans-burger/mobile.jpg",
    cards: [
      { title: "React Native", text: "One codebase with Expo for both iOS and Android." },
      { title: "Backends", text: "Supabase, Firebase or a custom REST backend, wired to the app." },
      { title: "Auth & Push", text: "Sign-in, push notifications and deep links that work." },
      { title: "Beta Testing", text: "TestFlight and Play Console internal testing before launch." },
      { title: "Store Review", text: "Submission and review handled, including the rejections." },
    ],
  },
  "brand-visual-identity": {
    short: "Branding",
    lead: "Identities that survive the jump from screen to print.",
    image: "/work/pullokiska/brand-01.jpg",
    cards: [
      { title: "Logo Systems", text: "Primary, secondary, monogram and responsive marks." },
      { title: "Typography", text: "Type pairings with web-ready font licensing." },
      { title: "Colour", text: "A colour system with accessible contrast pairs." },
      { title: "Guidelines", text: "A short brand guide and a Figma library your team can use." },
      { title: "Launch Kit", text: "Social templates, email headers and pitch decks." },
    ],
  },
  "enterprise-systems": {
    short: "Enterprise",
    lead: "The quiet systems that keep everything running.",
    image: null,
    cards: [
      { title: "Odoo ERP", text: "Modules, workflows and custom views built on Odoo." },
      { title: "Portals", text: "Payment gateways and application portals for large user groups." },
      { title: "Dashboards", text: "Multi-language admin dashboards for the people who run things." },
      { title: "Private AI", text: "Local-first RAG chatbots with Llama and Nomic Embed." },
      { title: "Integrations", text: "Internal APIs and data pipelines between your systems." },
    ],
  },
};
