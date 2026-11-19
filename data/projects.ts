export type Project = {
  num: string;
  name: string;
  url: string | null;
  tags: string[];
  description: string;
  color: string;
  year: string;
  category: string;
};

export const projects: Project[] = [
  {
    num: "01",
    name: "Sonia Spa & Wellness",
    url: "https://soniahouse.fi",
    tags: ["Next.js", "Vercel", "Zoho Mail", "Resend"],
    description:
      "Full brand website for Helsinki's premium spa — booking integration, multilingual support, contact form system with Zoho Mail and Resend.",
    color: "#C9A96E",
    year: "2025",
    category: "Web Design & Development",
  },
  {
    num: "02",
    name: "Caveman's Burger",
    url: null,
    tags: ["Astro", "Tailwind", "GloriaFood API", "React Native", "Expo"],
    description:
      "Restaurant website with integrated zero-commission ordering system via GloriaFood. Companion React Native mobile app with WebView checkout.",
    color: "#E85D3A",
    year: "2025",
    category: "Web + Mobile App",
  },
  {
    num: "03",
    name: "Pullokiska",
    url: "https://pullokiska.fi",
    tags: ["Web Design", "Branding", "UX/UI"],
    description:
      "Complete brand identity and responsive website for a Finnish local business. Full visual identity package.",
    color: "#4EA8DE",
    year: "2024",
    category: "Web Design & Branding",
  },
  {
    num: "04",
    name: "Kellin Kynnet",
    url: null,
    tags: ["Astro", "Tailwind", "GSAP", "ScrollTrigger", "i18n FI/EN"],
    description:
      "Luxury editorial website for a solo nail technician in Espoo. Warm aesthetic, scroll-driven GSAP motion, Finnish/English language toggle.",
    color: "#D4A0B9",
    year: "2026",
    category: "Web Design & Development",
  },
  {
    num: "05",
    name: "Yemeni Restaurant",
    url: null,
    tags: ["Astro", "Tailwind", "Trilingual FI/EN/AR", "RTL"],
    description:
      "Multi-location restaurant website across Helsinki, Espoo, and Vantaa. Full trilingual support with RTL Arabic layout handling.",
    color: "#7ED957",
    year: "2026",
    category: "Web Design & Development",
  },
  {
    num: "06",
    name: "SwearDictionary",
    url: "https://sweardictionary.com",
    tags: ["Next.js", "Supabase", "Vercel", "PostHog", "SEO"],
    description:
      "Multilingual profanity reference with 31 languages and 2,600+ words. Full SEO stack — sitemap, hreflang, JSON-LD, 2,000+ indexed pages.",
    color: "#FF6B6B",
    year: "2025",
    category: "Product / SaaS",
  },
  {
    num: "07",
    name: "RingLink",
    url: null,
    tags: ["React Native", "Expo", "Supabase", "iOS"],
    description:
      "Shared group alarm app shipped to the App Store. Real-time sync, TestFlight beta program, social media launch campaign.",
    color: "#A78BFA",
    year: "2025",
    category: "Mobile App",
  },
  {
    num: "08",
    name: "Ostim University Systems",
    url: null,
    tags: ["Odoo ERP", "Python", "LangChain", "Llama", "PostgreSQL"],
    description:
      "80+ university websites, student payment system, application portal, and fully local RAG-powered AI chatbot (Odoo 16 module, LangChain, Nomic Embed, Llama 3.3).",
    color: "#F59E0B",
    year: "2023–2024",
    category: "Enterprise Systems",
  },
];
