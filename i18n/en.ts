// All interface texts in English. `fi.ts` and `tr.ts` have the same shape.

const en = {
  meta: {
    title: "NeaEras — We build digital experiences",
    description:
      "NeaEras is a two-person studio building web, mobile, and enterprise products.",
    ogLocale: "en_US",
  },
  // Tailwind size classes for the giant headings. Each language tunes these
  // so the longest word fits the screen.
  sizes: {
    hero: "text-[length:min(13.3vw,27.5svh)]",
    services: "text-[13.4vw] md:text-[13.9vw]",
    work: "text-[18vw] md:text-[17vw]",
    about: "text-[16vw] md:text-[15vw]",
    contact: "text-[18vw] md:text-[17vw]",
  },
  skip: "Skip to content",
  nav: {
    work: "Our work",
    services: "How we help",
    studio: "The studio",
    contact: "Get in touch",
    menu: "Menu",
    close: "Close",
    main: "Main",
    home: "NeaEras — home",
    language: "Language",
  },
  hero: {
    lines: ["We design and", "build digital", "products that last."],
    blurb:
      "A Helsinki-based studio building web, mobile, and enterprise products for teams who care about every detail.",
    ticker: [
      "Because a slow website is a closed door.",
      "Because your customers decide in three seconds.",
      "Because good work deserves to be found.",
    ],
  },
  statement: {
    q1: "So what makes a digital experience good?",
    q2: "And how do we build one?",
    lead: "We’re a design and engineering studio that partners with ambitious teams to sharpen their brand, craft digital products, and ship software that scales.",
    pillars: [
      {
        title: "Websites & Digital Platforms",
        description:
          "You get fast, distinctive web experiences engineered to convert visitors and stand out.",
      },
      {
        title: "Build a Stronger Brand",
        description:
          "You get a visual identity and design system that people recognise, trust, and remember.",
      },
      {
        title: "Enterprise Systems & AI",
        description:
          "You get smarter internal tools and scalable platforms that save time and drive growth.",
      },
      {
        title: "Build Digital Products",
        description:
          "You get polished web and mobile apps that solve real problems, launch fast, and scale.",
      },
    ],
  },
  featured: {
    all: "All cases",
    view: "View",
    label: "Selected cases",
  },
  pills: {
    label: "Our clients",
    text: "are restaurants, spas, founders and institutions making progress.",
  },
  servicesSection: {
    small: "Our services create real impact",
    big: ["Everything", "digital."],
    heading: "Services",
    learnMore: "Learn more",
    projects: "Projects",
    goToServices: "Go to services",
  },
  facts: {
    about: "About",
    aboutText:
      "NeaEras is a two-person studio building web, mobile and enterprise products for teams who care about the details.",
    numbers: "In numbers",
    how: "How we work",
    people: "Two people",
    aboutLink: "About the studio →",
  },
  cta: {
    title: "Ready to build something that sets your brand apart?",
    muted: "Let’s build it together.",
    text: "We're big on collaboration, and small enough to care. No brief is too small or too complex.",
    button: "Contact",
    emailLabel: "Email NeaEras",
    workLabel: "See our projects",
  },
  footer: {
    location: "Helsinki, Finland",
    country: "Finland",
    remote: "Working worldwide — remote-first.",
    credit: "Designed and built by NeaEras",
    stayTitle: "Stay up to date",
    stayText:
      "We’ll send occasional updates with insights from the work we’ve shipped.",
    emailPlaceholder: "Email Address",
    subscribe: "Subscribe",
    subscribed: "Subscribed",
  },
  notFound: {
    text: "This page is not here.",
    back: "Back to the home page →",
  },
  workPage: {
    metaTitle: "Work — NeaEras",
    metaDescription: "Selected projects from the NeaEras studio.",
    title: "Our work",
    label: "Selected projects",
    heading: "An overview of selected case studies and studio projects.",
    view: "View project",
    text: "brands, apps and systems we have shipped. Open any project to read more.",
    ctaLead: "Ready to build something that sets your brand apart?",
    ctaMuted: "Let’s build it together.",
    ctaButton: "Contact",
  },
  project: {
    client: "Client",
    scope: "Scope",
    year: "Year",
    challenge: "The Challenge",
    solution: "The Solution",
    impact: "The Impact",
    next: "Next Project",
    nextLabel: "Next project",
    nextCursor: "Next",
    visit: "Visit the live site →",
    closing: "Want to build something like this?",
    talk: "Let's talk.",
    onPhone: "on a phone",
    picture: "picture",
  },
  about: {
    metaTitle: "About — NeaEras",
    title: "The studio",
    label: "About",
    text: "a small studio for ambitious work, based in Helsinki.",
    who: "Who",
    whoLead:
      "NeaEras is a two-person studio based in Helsinki. We build websites, mobile apps, brand identities, and internal systems — from one-page marketing sites to 80+ university portals.",
    whoText:
      "We take on work where design and engineering are the same conversation. One of us writes the code; the other shapes how it looks and feels. No handoffs. No middle layer.",
    numbers: "In numbers",
    team: "Team",
    tools: "Tools we reach for",
    // Same order as the tool groups in the About page.
    groups: ["Frontend", "Mobile", "Backend", "Enterprise & AI", "Tooling"],
  },
  contact: {
    metaTitle: "Contact — NeaEras",
    metaDescription: "Start a project with NeaEras.",
    title: "Say hello",
    label: "Start a project",
    text: "tell us what you are building, and when it needs to ship.",
    email: "Email",
    studio: "Studio",
    location: "Helsinki, Finland",
    remote: "Working worldwide — remote-first.",
    takeOn: "What we take on",
    takeOnList: [
      "Marketing & brand sites",
      "Mobile apps (iOS / Android)",
      "Visual identity systems",
      "Enterprise platforms & AI tooling",
    ],
  },
  form: {
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@domain.com",
    scope: "Scope",
    scopes: ["Website", "Mobile App", "Brand", "Enterprise System"],
    budget: "Budget",
    message: "Tell us about the project",
    messagePlaceholder: "What are you building, and when does it need to ship?",
    send: "Send inquiry →",
    sending: "Sending…",
    opening: "Opening your mail client…",
    subject: "NeaEras — new inquiry from",
  },
  service: {
    service: "Service",
    get: "What you get",
    fit: "Good fit if",
    end: "At the end",
    how: "How we work",
    questions: "Questions",
    next: "Next service",
  },
};

export default en;
export type Dict = typeof en;
