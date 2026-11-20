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
  /** Empty when the year is not known. The pages then hide it. */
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
    num: "02",
    slug: "kello-kellari",
    name: "Kello & Kellari",
    url: "https://www.kellokellari.fi",
    tags: ["Next.js", "Tailwind", "Supabase", "JSON-LD", "Vercel"],
    description:
      "Website for a restaurant, café and bar in Kellokoski. Full menu, a lunch list that updates every day, delivery and venue hire information, and structured data for search engines.",
    color: "#B8862F",
    year: "2026",
    category: "Web Design & Development",
    images: shots("kello-kellari", ["01", "02", "03", "04"]),
    mobile: "/work/kello-kellari/mobile.jpg",
    caption: "A village restaurant with today's lunch up front.",
    headline: "Putting today's lunch first for Kello & Kellari",
    statement: "Good food, a better mood, and a menu that is never out of date.",
    challenge:
      "Kello & Kellari is a restaurant, café and bar in one building. Guests ask the same things every day: what is for lunch, what is on the menu, and is it open. The answers change, and the staff have no time to edit a website.",
    solution:
      "We designed a calm, dark-and-cream site around the food and built it on Next.js. The lunch list comes from a small lunch service, so the kitchen updates it in one place.",
    solutionPoints: [
      "A weekly lunch list that updates itself every day",
      "The full menu, delivery area and venue hire on clear pages",
      "Restaurant data that search engines can read",
    ],
    impact:
      "Guests see today's lunch, the menu and the opening hours in seconds, and the team changes content without touching the design.",
  },
  {
    num: "03",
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
    num: "04",
    slug: "hilot-by-jembrao",
    name: "Hilot by Jembrao",
    url: "https://hilotbyjembrao.fi",
    tags: ["React", "Vite", "Framer Motion", "Resend", "Custom CMS", "i18n EN/FI"],
    description:
      "Website for a private Hilot massage studio in Rovaniemi. English and Finnish, a contact form, and a custom admin page where the owner edits texts and pictures herself.",
    color: "#1D2B4A",
    year: "2026",
    category: "Web Design & Development",
    images: shots("hilot-by-jembrao", ["01", "02", "03", "04", "05"]),
    mobile: "/work/hilot-by-jembrao/mobile.jpg",
    caption: "Ancient ritual, Arctic stillness.",
    headline: "Bringing a Filipino healing tradition to Lapland, online",
    statement: "A quiet site for a quiet practice.",
    challenge:
      "Hilot is a traditional Filipino healing massage that few people in Finland know. The studio in Rovaniemi needed to explain it, earn trust, and also present its stays and hosting services, in English and Finnish.",
    solution:
      "We designed a deep-blue, editorial site that tells the story first and sells second. It is a fast React site with prerendered pages, and it has its own small admin page for content.",
    solutionPoints: [
      "English and Finnish pages with correct language links for search engines",
      "A custom admin page: the owner edits texts and pictures without a developer",
      "Contact form with email delivery through Resend",
    ],
    impact:
      "The studio has one place that explains Hilot, shows every service and takes enquiries, and the owner keeps it current herself.",
  },
  {
    num: "05",
    slug: "ringlink",
    name: "RingLink",
    url: "https://ringlinkalarm.com",
    tags: ["SwiftUI", "AlarmKit", "Supabase", "Firebase", "iOS"],
    description:
      "Shared group alarm app shipped to the App Store. Real-time sync, a widget and Live Activity, a TestFlight beta programme and a launch landing page.",
    color: "#FF5A36",
    year: "2025",
    category: "Mobile App",
    images: shots("ringlink", ["01", "02", "03", "04"]),
    mobile: "/work/ringlink/mobile.jpg",
    caption: "One alarm for the whole group.",
    headline: "Shipping a shared alarm to the App Store",
    statement: "An alarm that rings for everyone at once.",
    challenge:
      "Group plans fail when one person oversleeps. RingLink needed alarms that stay in sync across phones in real time.",
    solution:
      "We built the app natively in SwiftUI with AlarmKit on Supabase, ran a TestFlight beta, and took it through App Store review.",
    solutionPoints: [
      "Real-time sync between group members",
      "A TestFlight beta programme before launch",
      "A landing page and beta invite emails for the launch",
    ],
    impact: "RingLink is live on the App Store.",
  },
  {
    num: "06",
    slug: "snacky",
    name: "Snacky",
    url: null,
    tags: ["Next.js", "Tailwind", "Resend", "Markdown", "i18n FI/EN", "Playwright"],
    description:
      "New website for a Helsinki burger chain with four restaurants. Finnish and English, menus, location pages with opening hours, news, job applications, and a link to online ordering.",
    color: "#F6D21F",
    year: "2026",
    category: "Web Design & Development",
    images: shots("snacky", ["01", "02", "03", "04", "05"]),
    mobile: "/work/snacky/mobile.jpg",
    caption: "Helsinki legends since 1980.",
    headline: "A new home for a Helsinki burger legend",
    statement: "American diner, Helsinki attitude.",
    challenge:
      "Snacky has served burgers since 1980 and now has restaurants in Helsinki, Espoo, Kerava and Järvenpää. The old site was a blog-style page that hid the menu and the locations. Prices and selection differ by restaurant.",
    solution:
      "We designed a loud, diner-style site in the brand's yellow and blue, and built it on Next.js with all content in files. Each restaurant has its own page, menu and order link.",
    solutionPoints: [
      "A page for each restaurant with opening hours, menu and ordering",
      "Finnish and English from one codebase",
      "News, job applications and contact forms that send email",
    ],
    impact:
      "Guests find the nearest Snacky, its menu and the order button in a few taps. The new site is built and waits for the domain switch.",
  },
  {
    num: "07",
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
    num: "08",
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
    num: "09",
    slug: "blackstone",
    name: "Black Stone",
    url: null,
    tags: ["Branding", "Logo Design", "Web Design", "Responsive"],
    description:
      "Complete rebrand and a responsive website for a design-and-build contracting company in Dubai: logo, colours, typography and visual identity.",
    color: "#1F1F1F",
    year: "",
    category: "Web Design & Branding",
    images: shots("blackstone", ["01", "02", "03", "04", "05"]),
    mobile: null,
    caption: "A solid identity for a company that builds.",
    headline: "Rebuilding the brand of a Dubai contractor",
    statement: "A name like Black Stone needs an identity with weight.",
    challenge:
      "Black Stone designs and builds villas in Dubai. Its work looked premium, but its brand and website did not match the buildings.",
    solution:
      "We made a full rebrand and a responsive website that puts the projects first.",
    solutionPoints: [
      "A new logo and wordmark",
      "A colour palette and typography system",
      "A project-led website and a company profile in the same style",
    ],
    impact:
      "The company now looks the same on its website, its company profile and its site boards.",
  },
  {
    num: "10",
    slug: "ansari-group",
    name: "Ansari Group",
    url: null,
    tags: ["Branding", "Logo Design", "Typography", "Brand Guidelines", "Web Design"],
    description:
      "A professional website with full branding services for a family business group: logo creation, typography, colours and brand guidelines.",
    color: "#2A86C7",
    year: "",
    category: "Web Design & Branding",
    images: shots("ansari-group", ["01", "02", "03", "04", "05"]),
    mobile: null,
    caption: "One mark for a group with many businesses.",
    headline: "One identity for a group of many businesses",
    statement: "A long company history, told with one clear mark.",
    challenge:
      "The Ansari group grew across several industries over many years. It needed one identity that works for all of them, and a website that tells the company history clearly.",
    solution:
      "We created the brand from the logo up, wrote the guidelines, and launched a website in the new style.",
    solutionPoints: [
      "A monogram logo in blue and gold",
      "Typography, colour codes and brand guidelines",
      "A website with the company history as a timeline",
    ],
    impact:
      "The group presents every business under one recognisable mark, online and in print.",
  },
  {
    num: "11",
    slug: "wecontrol",
    name: "WeControl",
    url: null,
    tags: ["Podcast Production", "Audio", "Branding", "Cover Art"],
    description:
      "A podcast produced from concept to execution, with audio production and a visual identity: wordmark, colours, typography and cover art.",
    color: "#F0453F",
    year: "",
    category: "Podcast & Branding",
    images: shots("wecontrol", ["01", "02", "03", "04", "05"]),
    mobile: null,
    caption: "A podcast, from first idea to finished episode.",
    headline: "Producing a podcast from concept to release",
    statement: "A show needs a sound and a face.",
    challenge:
      "WeControl started as an idea for a podcast. It needed a format, clean audio and a look that people recognise in a podcast app.",
    solution:
      "We produced the show from concept to finished audio and designed its identity.",
    solutionPoints: [
      "Concept and audio production",
      "A wordmark, a colour wheel and typography",
      "Cover art that reads well at small sizes",
    ],
    impact:
      "WeControl went out as a finished show with one consistent look.",
  },
];
