export type FAQ = { q: string; a: string };

export type Service = {
  num: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  whereItFits: string[];
  whatYoullHave: string[];
  faq: FAQ[];
  nextSlug: string;
};

export const services: Service[] = [
  {
    num: "S01",
    slug: "web-design-development",
    title: "Web Design & Development",
    tagline:
      "Marketing sites, product sites, and editorial experiences that load fast and hold up.",
    description:
      "We design and build the front door to your business — one codebase, one pair of hands, measurable outcomes.",
    deliverables: [
      "Next.js & Astro builds tuned for Core Web Vitals",
      "Editorial content models (MDX, Sanity, or headless CMS)",
      "Forms, newsletter, and transactional email (Resend, Zoho)",
      "SEO groundwork, sitemap, and analytics",
      "Vercel deploy pipeline with preview URLs",
    ],
    whereItFits: [
      "A marketing site that needs to feel as polished as the product",
      "A rebrand or relaunch with a hard deadline",
      "A product site that needs docs, blog, and pricing in one place",
      "Editorial projects where typography and motion are the product",
    ],
    whatYoullHave: [
      "A site you can actually edit without calling us",
      "Page speed scores that don't embarrass you",
      "A deploy pipeline that ships on every git push",
      "Documentation for the parts only we would otherwise know",
    ],
    faq: [
      {
        q: "How long does a typical site take?",
        a: "Most marketing sites go live in 4–8 weeks. Editorial or product sites with heavy content modelling run 8–12.",
      },
      {
        q: "Do you work with existing design systems?",
        a: "Yes. If you already have a brand or Figma library, we build against it. If not, Sajjad shapes one as part of the engagement.",
      },
      {
        q: "Can you take over a site that someone else started?",
        a: "Often, yes — we'll audit it first and tell you honestly whether rescuing it is cheaper than rebuilding.",
      },
      {
        q: "What happens after launch?",
        a: "Retainer or per-change support — your call. Most clients keep us on a small monthly retainer for tweaks and content updates.",
      },
    ],
    nextSlug: "mobile-apps",
  },
  {
    num: "S02",
    slug: "mobile-apps",
    title: "Mobile Apps",
    tagline:
      "iOS and Android apps shipped end-to-end — from first screen to App Store review.",
    description:
      "Cross-platform apps built with React Native and Expo, wired to the backends you already have or the ones we build for you.",
    deliverables: [
      "React Native + Expo app (iOS & Android from one codebase)",
      "Supabase, Firebase, or custom REST backends",
      "Auth, push notifications, and deep links",
      "TestFlight and Play Console internal testing",
      "App Store submission and review handling",
    ],
    whereItFits: [
      "A companion app for an existing web product",
      "A standalone consumer app where design is the differentiator",
      "Internal tools for field teams that don't fit on a desktop",
      "MVPs that need to be in stores within a quarter",
    ],
    whatYoullHave: [
      "Apps live in both stores under your developer account",
      "A single codebase two people can maintain",
      "Over-the-air updates via Expo so small fixes don't need review",
      "Analytics and crash reporting wired from day one",
    ],
    faq: [
      {
        q: "Native or cross-platform?",
        a: "We default to React Native + Expo. It covers 95% of product apps, ships faster, and one codebase stays sane. If you need heavy native features, we'll tell you up front.",
      },
      {
        q: "Who owns the Apple and Google developer accounts?",
        a: "You do. We publish from your accounts so nothing is locked to us.",
      },
      {
        q: "Do you handle the App Store review process?",
        a: "Yes, including rejections. Most apps get through in 1–3 submissions; we handle the back-and-forth.",
      },
      {
        q: "What about Android-only or iOS-only?",
        a: "Same price, same codebase — we just ship to one store. Most clients end up wanting both within a year.",
      },
    ],
    nextSlug: "brand-visual-identity",
  },
  {
    num: "S03",
    slug: "brand-visual-identity",
    title: "Brand & Visual Identity",
    tagline:
      "Logos, type systems, and brand guidelines that survive the jump from screen to print.",
    description:
      "The visual language your product lives inside — built by Sajjad, implemented by Farouq, consistent across every surface.",
    deliverables: [
      "Logo system (primary, secondary, monogram, responsive marks)",
      "Typography pairings with web-ready font licensing",
      "Color system with accessible contrast pairs",
      "Brand guidelines PDF + Figma library",
      "Launch collateral: social templates, email headers, pitch decks",
    ],
    whereItFits: [
      "A new company that needs an identity before the site",
      "A product rebrand where the old mark no longer fits",
      "Brand cleanup — you have assets everywhere, none of them match",
      "Restaurants, spas, and local businesses that need print and digital at once",
    ],
    whatYoullHave: [
      "A Figma library your team can actually use",
      "Every file format your printers and press kits will ever ask for",
      "Guidelines written for humans, not a 200-page brand bible",
      "A site and/or app already wearing the new identity (if bundled)",
    ],
    faq: [
      {
        q: "Can we get a brand without a website?",
        a: "Yes — standalone brand engagements are common. We hand off Figma and a guidelines PDF, and you take it from there.",
      },
      {
        q: "Do you do naming?",
        a: "Sometimes. We'll workshop names if you're stuck, but we're not a naming agency — we're better at the visual side.",
      },
      {
        q: "How many logo rounds do we get?",
        a: "Three directions up front, then one refinement pass. More iteration means we missed the brief; we'd rather fix the brief.",
      },
      {
        q: "What about print production?",
        a: "We prep the files and recommend printers we trust. We don't act as print broker — you go direct, our markup goes to zero.",
      },
    ],
    nextSlug: "enterprise-systems",
  },
  {
    num: "S04",
    slug: "enterprise-systems",
    title: "Enterprise Systems",
    tagline:
      "Internal tools, ERP customization, and private AI — the boring systems that keep everything running.",
    description:
      "The unglamorous half of software: Odoo modules, payment portals, RAG chatbots running on your own hardware.",
    deliverables: [
      "Odoo ERP modules, workflows, and custom views",
      "Payment gateways and application portals",
      "Multi-language admin dashboards (we've shipped 31 languages)",
      "Local-first RAG / LLM chatbots (Llama, Nomic Embed)",
      "Internal API integrations and data pipelines",
    ],
    whereItFits: [
      "Universities, institutions, or companies with 10+ internal systems",
      "Odoo customization that the official partner network can't scope",
      "AI assistants that can't send your data to OpenAI",
      "Application and approval workflows spanning dozens of forms",
    ],
    whatYoullHave: [
      "Systems your team can operate without a consultant on retainer",
      "Self-hosted AI that runs entirely on your infrastructure",
      "Admin panels in the languages your staff actually speak",
      "Documentation written for the next developer, not for us",
    ],
    faq: [
      {
        q: "Do you host the AI models?",
        a: "You do. Everything runs on your hardware — we install, tune, and hand over. No data leaves your network.",
      },
      {
        q: "Are you an Odoo partner?",
        a: "No. We've built on Odoo for years but operate independently — which means no per-seat fees and no reseller markup.",
      },
      {
        q: "Can you integrate with SAP, Salesforce, or Microsoft Dynamics?",
        a: "Yes, via their APIs. The integration layer is usually the hardest part and we scope it carefully up front.",
      },
      {
        q: "What size team do you work with?",
        a: "We've shipped for 2-person startups and 80+ branch universities. The engagement scales; the team stays two.",
      },
    ],
    nextSlug: "web-design-development",
  },
];

export const stats = [
  { value: "90+", label: "Projects shipped" },
  { value: "8+", label: "Clients in Finland" },
  { value: "5+", label: "Clients in UAE" },
  { value: "7+", label: "Clients in Turkey" },
];

export type ProcessStep = {
  num: string;
  title: string;
  description: string;
};

export const process: ProcessStep[] = [
  {
    num: "01",
    title: "Scope",
    description:
      "We pin down what you're actually shipping — the outcome, the audience, the deadline. One shared brief everyone signs off on. No 40-page deck.",
  },
  {
    num: "02",
    title: "Design",
    description:
      "Sajjad shapes the visual direction; Farouq maps the build. You see early mockups and a working prototype — not a surprise reveal in week six.",
  },
  {
    num: "03",
    title: "Ship",
    description:
      "One codebase, one deploy pipeline, one person who knows every pixel and every endpoint. Most builds go live in 4–8 weeks.",
  },
  {
    num: "04",
    title: "Support",
    description:
      "We stick around. Post-launch tweaks, content updates, and the occasional feature drop — priced by retainer or per change, your call.",
  },
];
