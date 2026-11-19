// NOTE: headline, caption, statement, challenge, solution, solutionPoints and impact
// are DRAFT copy written for the redesign. Review them before publishing.

export type Project = {
  num: string;
  slug: string;
  name: string;
  url: string | null;
  tags: string[];
  description: string;
  color: string;
  year: string;
  category: string;
  /** Desktop pictures, first one is the cover. Empty = show a colour block. */
  images: string[];
  mobile: string | null;
  caption: string;
  headline: string;
  statement: string;
  challenge: string;
  solution: string;
  solutionPoints: string[];
  impact: string;
};

const shots = (slug: string, files: string[]) =>
  files.map((f) => `/work/${slug}/${f}.jpg`);

export const projects: Project[] = [
  {
    num: "01",
    slug: "sonia-spa-wellness",
    name: "Sonia Spa & Wellness",
    url: "https://soniahouse.fi",
    tags: ["Next.js", "Vercel", "Zoho Mail", "Resend"],
    description:
      "Full brand website for Helsinki's premium spa — booking integration, multilingual support, contact form system with Zoho Mail and Resend.",
    color: "#C9A96E",
    year: "2025",
    category: "Web Design & Development",
    images: shots("sonia-spa-wellness", ["01", "02", "04", "05", "03"]),
    mobile: "/work/sonia-spa-wellness/mobile.jpg",
    caption: "A calm front door for a Helsinki spa.",
    headline: "Building a calm, bookable home for Sonia House",
    statement: "One site that sells the feeling before the treatment.",
    challenge:
      "Sonia House offers spa, beauty, personal care and events under one roof. Guests needed to understand that range in seconds, in Finnish or English, and reach a booking without phoning.",
    solution:
      "We designed a warm, editorial site around large photography and a short path to booking, then built it on Next.js so it stays fast on a phone.",
    solutionPoints: [
      "Service pages grouped the way guests think: spa, care, events",
      "Finnish and English content from one codebase",
      "Contact and booking forms wired to Zoho Mail and Resend",
    ],
    impact:
      "The spa now has one place to send every guest. Offers, packages and the gallery are easy for the team to keep current, and enquiries arrive in one inbox.",
  },
  {
    num: "02",
    slug: "cavemans-burger",
    name: "Caveman's Burger",
    url: null,
    tags: ["Astro", "Tailwind", "GloriaFood API", "React Native", "Expo"],
    description:
      "Restaurant website with integrated zero-commission ordering system via GloriaFood. Companion React Native mobile app with WebView checkout.",
    color: "#E85D3A",
    year: "2025",
    category: "Web + Mobile App",
    images: shots("cavemans-burger", ["01", "02"]),
    mobile: "/work/cavemans-burger/mobile.jpg",
    caption: "Ordering without the commission.",
    headline: "Taking orders direct for Caveman's Burger",
    statement: "A burger brand that keeps its own customers.",
    challenge:
      "Delivery platforms take a cut of every order and own the customer relationship. Caveman's Burger wanted its own channel, on the web and on a phone, without running a tech team.",
    solution:
      "We built a bold Astro site with ordering through GloriaFood, and a companion React Native app that shares the same checkout.",
    solutionPoints: [
      "Zero-commission ordering on the restaurant's own domain",
      "One menu source for the site and the app",
      "A loud, fire-grilled visual identity carried through every screen",
    ],
    impact:
      "Regulars can order straight from the restaurant on any device, and the kitchen keeps the margin on those orders.",
  },
  {
    num: "03",
    slug: "pullokiska",
    name: "Pullokiska",
    url: "https://pullokiska.fi",
    tags: ["Web Design", "Branding", "UX/UI"],
    description:
      "Complete brand identity and responsive website for a Finnish local business. Full visual identity package.",
    color: "#4EA8DE",
    year: "2024",
    category: "Web Design & Branding",
    images: shots("pullokiska", [
      "01",
      "brand-01",
      "brand-02",
      "04",
      "brand-03",
      "brand-04",
      "02",
    ]),
    mobile: "/work/pullokiska/mobile.jpg",
    caption: "A roadside classic, redrawn.",
    headline: "Giving a roadside classic a new identity",
    statement: "Same coffee pot since 1957. A sharper face for today.",
    challenge:
      "Pullokiska is a landmark kiosk with decades of history and almost no consistent branding. The lunch menu changes every day and most visitors check it on a phone from the road.",
    solution:
      "We drew a full visual identity and built a responsive site around the two things people come for: today's lunch and how to get there.",
    solutionPoints: [
      "Logo, colour and type system for print and screen",
      "A weekly lunch menu that is readable in one glance",
      "Photography and tone that keep the kiosk's own character",
    ],
    impact:
      "The kiosk now looks like one place everywhere it appears, from the sign on the road to the menu on a phone.",
  },
  {
    num: "04",
    slug: "kellin-kynnet",
    name: "Kellin Kynnet",
    url: null,
    tags: ["Astro", "Tailwind", "GSAP", "ScrollTrigger", "i18n FI/EN"],
    description:
      "Luxury editorial website for a solo nail technician in Espoo. Warm aesthetic, scroll-driven GSAP motion, Finnish/English language toggle.",
    color: "#D4A0B9",
    year: "2026",
    category: "Web Design & Development",
    images: shots("kellin-kynnet", ["01", "04", "02", "03"]),
    mobile: "/work/kellin-kynnet/mobile.jpg",
    caption: "Editorial polish for a one-person studio.",
    headline: "An editorial website for a solo nail studio",
    statement: "A one-person business that looks like a magazine.",
    challenge:
      "A solo nail technician competes with salon chains on trust and taste. The site had to show the work at its best and make booking feel personal.",
    solution:
      "We built a warm, type-led Astro site where the photography leads and scroll-driven motion sets the pace.",
    solutionPoints: [
      "Large editorial type and a quiet, warm palette",
      "GSAP ScrollTrigger motion that never blocks reading",
      "Finnish and English with a single toggle",
    ],
    impact:
      "Services, prices and the gallery live in one place, and the studio presents itself with the same care as the work.",
  },
  {
    num: "05",
    slug: "yemeni-restaurant",
    name: "Yemeni Restaurant",
    url: null,
    tags: ["Astro", "Tailwind", "Trilingual FI/EN/AR", "RTL"],
    description:
      "Multi-location restaurant website across Helsinki, Espoo, and Vantaa. Full trilingual support with RTL Arabic layout handling.",
    color: "#7ED957",
    year: "2026",
    category: "Web Design & Development",
    images: shots("yemeni-restaurant", ["01", "02", "03"]),
    mobile: "/work/yemeni-restaurant/mobile.jpg",
    caption: "Three cities, three languages, one site.",
    headline: "One restaurant site in three languages",
    statement: "Finnish, English and Arabic, each one first-class.",
    challenge:
      "The restaurant serves three cities and three language groups. Arabic reads right to left, so a translated copy of a left-to-right layout was not enough.",
    solution:
      "We built an Astro site with a full right-to-left layout for Arabic and shared content for Helsinki, Espoo and Vantaa.",
    solutionPoints: [
      "True RTL layout, not mirrored text",
      "Location pages with hours and directions per city",
      "A menu that is quick to scan on a phone",
    ],
    impact:
      "Every guest reads the menu and finds the nearest location in their own language.",
  },
  {
    num: "06",
    slug: "sweardictionary",
    name: "SwearDictionary",
    url: "https://sweardictionary.com",
    tags: ["Next.js", "Supabase", "Vercel", "PostHog", "SEO"],
    description:
      "Multilingual profanity reference with 31 languages and 2,600+ words. Full SEO stack — sitemap, hreflang, JSON-LD, 2,000+ indexed pages.",
    color: "#FF6B6B",
    year: "2025",
    category: "Product / SaaS",
    images: shots("sweardictionary", ["01", "04", "03"]),
    mobile: "/work/sweardictionary/mobile.jpg",
    caption: "The world's swear words, properly documented.",
    headline: "Documenting the world's swear words, properly",
    statement: "A reference product built to be found.",
    challenge:
      "A dictionary is only useful if people can find the word. With 31 languages and thousands of entries, search engines had to understand every page.",
    solution:
      "We built a Next.js and Supabase product with a complete SEO foundation and an editorial look that takes a silly subject seriously.",
    solutionPoints: [
      "Sitemap, hreflang and JSON-LD on every entry",
      "Severity ratings and cultural notes per word",
      "PostHog analytics to see what people search for",
    ],
    impact:
      "More than 2,600 words across 31 languages are live, with over 2,000 pages indexed.",
  },
  {
    num: "07",
    slug: "ringlink",
    name: "RingLink",
    url: null,
    tags: ["React Native", "Expo", "Supabase", "iOS"],
    description:
      "Shared group alarm app shipped to the App Store. Real-time sync, TestFlight beta program, social media launch campaign.",
    color: "#FF5A36",
    year: "2025",
    category: "Mobile App",
    images: [],
    mobile: null,
    caption: "One alarm for the whole group.",
    headline: "Shipping a shared alarm to the App Store",
    statement: "An alarm that rings for everyone at once.",
    challenge:
      "Group plans fail when one person oversleeps. RingLink needed alarms that stay in sync across phones in real time.",
    solution:
      "We built the app in React Native and Expo on Supabase, ran a TestFlight beta, and took it through App Store review.",
    solutionPoints: [
      "Real-time sync between group members",
      "A TestFlight beta programme before launch",
      "Launch campaign assets for social media",
    ],
    impact: "RingLink is live on the App Store.",
  },
  {
    num: "08",
    slug: "ostim-university-systems",
    name: "Ostim University Systems",
    url: null,
    tags: ["Odoo ERP", "Python", "LangChain", "Llama", "PostgreSQL"],
    description:
      "80+ university websites, student payment system, application portal, and fully local RAG-powered AI chatbot (Odoo 16 module, LangChain, Nomic Embed, Llama 3.3).",
    color: "#DAD5CE",
    year: "2023–2024",
    category: "Enterprise Systems",
    images: [],
    mobile: null,
    caption: "The systems behind a university.",
    headline: "Running a university on one set of systems",
    statement: "The quiet software a whole campus depends on.",
    challenge:
      "A university runs on dozens of sites and forms. Students apply, pay and ask questions around the clock, and the data cannot leave the campus.",
    solution:
      "We built on Odoo 16: websites, a payment system, an application portal and an AI assistant that runs fully on local hardware.",
    solutionPoints: [
      "80+ university websites on one platform",
      "Student payments and applications in one portal",
      "A local RAG chatbot with LangChain, Nomic Embed and Llama 3.3",
    ],
    impact:
      "Staff manage sites, payments and applications in one system, and students get answers without their data leaving the university.",
  },
];
