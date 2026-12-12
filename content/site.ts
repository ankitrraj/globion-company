// Site-wide content. Edit here, not in components.

export const site = {
  name: "Globion Technologies",
  shortName: "globion",
  url: "https://globion.co",
  tagline: "A platform that scales.",
  description:
    "Globion builds AI-native products like EnglishPersonAI, AICampz, LexaBook and AR Mail on one platform, made to serve thousands of people at once.",
  email: "support@globion.co",
  /** Cal.com booking link, "username/event-slug" (from cal.com/username/event-slug).
   *  Empty → "Book a call" falls back to email. */
  cal: "ankit-rajoria-tzefz9/consultancy",
};

/** Social profiles. An icon only shows in the footer once its href is filled in. */
export const socials: { name: "LinkedIn" | "Discord" | "GitHub" | "Instagram" | "X" | "YouTube"; href: string }[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/globion-technologies-a04926454/" },
  { name: "Discord", href: "" },
  { name: "GitHub", href: "https://github.com/Globiontechnologies" },
  { name: "Instagram", href: "" },
  { name: "X", href: "https://x.com/Globion_tech" },
  { name: "YouTube", href: "https://www.youtube.com/@GlobionTechnologies" },
];

/** People on /company/founders. Photos live in public/team as 4:5 cut-outs on one studio backdrop (960x1200). */
export const team: { name: string; role: string; bio?: string; href?: string; hrefLabel?: string; image?: string }[] = [
  {
    name: "Ankit Rajoria",
    role: "Founder and Chief Technology Officer",
    bio: "Ankit Rajoria founded Globion and leads its technology: the shared platform and the products built on it.",
    href: "https://x.com/ANKIT___R",
    hrefLabel: "Follow on X",
    image: "/team/ankit-rajoria-studio.jpg",
  },
  {
    name: "Rohit Choudhary",
    role: "Co-founder and Chief Executive Officer",
    bio: "Rohit Choudhary co-founded Globion and leads the company: its direction, business and operations.",
    image: "/team/rohit-choudhary-studio.jpg",
  },
];

/** Shown under the founders on /company/founders, one section per group. A card with an empty name shows the role only. */
export const leadership: { title: string; people: typeof team }[] = [
  {
    title: "Operations and Marketing",
    people: [
      {
        name: "", // TODO: add the name
        role: "Head of Operations and Marketing",
        bio: "Leads Globion's day-to-day operations and its marketing across all products.",
        image: "/team/operations-marketing-head-studio.jpg",
      },
    ],
  },
];

/** Accordion above the footer. A link without an href shows as plain text with a "Soon" tag. */
export const footerNav: { title: string; note?: string; links: { label: string; href?: string }[] }[] = [
  {
    title: "Policies",
    links: [{ label: "Privacy policy" }, { label: "Terms of service" }],
  },
  {
    title: "Consultancy",
    note: "Need AI built into your own product? Tell us what you are working on.",
    links: [
      { label: "Plans and pricing", href: "/consultancy" },
      { label: "Book a call", href: "/consultancy#pricing" },
    ],
  },
  { title: "Products", links: [] }, // filled from content/products.ts
  {
    title: "Company",
    links: [
      { label: "Founders", href: "/company/founders" },
      { label: "Contact", href: `mailto:${site.email}` },
      ...socials.filter((s) => s.href).map((s) => ({ label: s.name, href: s.href })),
    ],
  },
];

/** Hero carousel. `glow` is the pair of colours the hero background takes while the slide is in the centre. */
export const heroSlides: { name: string; src: string; alt: string; href?: string; glow: [string, string] }[] = [
  {
    name: "EnglishPersonAI",
    src: "/hero/englishpersonai.jpg",
    alt: "EnglishPersonAI: AI-powered learning, real-world confidence. Learn English by actually talking.",
    href: "https://englishpersonai.com",
    glow: ["#7d95ff", "#c3b2ff"],
  },
  {
    name: "AICampz",
    src: "/hero/aicampz.jpg",
    alt: "AICampz turns into agentic AI: attendance, live quiz, AI notes and weekly reports.",
    href: "https://aicampz.com",
    glow: ["#ff8a2a", "#ffd08f"],
  },
  {
    name: "LexaBook",
    src: "/hero/lexabook.jpg",
    alt: "LexaBook: smart bookkeeping for growing businesses.",
    href: "https://lexabook.me",
    glow: ["#2fbfa6", "#dff08e"],
  },
  {
    name: "AICampz brand",
    src: "/hero/aicampz-brand.jpg",
    alt: "The AICampz logo on an indigo gradient.",
    href: "https://aicampz.com",
    glow: ["#3247ff", "#ff8ad8"],
  },
];

/** Consultancy page pricing. `featured` gets the orange card. */
export const plans: { id?: string; name: string; blurb: string; scope?: string; featured?: boolean; badge?: string; lead?: string; features: { text: string; tag?: string }[] }[] = [
  {
    name: "One Pager",
    blurb: "A high-converting landing page, designed and built end-to-end.",
    features: [
      { text: "Single high-converting landing page" },
      { text: "Custom design + React / Next / Tailwind build" },
      { text: "2 revision rounds" },
      { text: "Delivered in 1–2 weeks" },
      { text: "SEO, hosting & deployment handled" },
      { text: "24-hour support on a private channel" },
      { text: "Add-on: Extra pages available" },
    ],
  },
  {
    name: "Company Site",
    blurb: "A complete multi-page site that makes you look like a category leader.",
    featured: true,
    badge: "Most popular",
    lead: "Everything in One Pager, plus",
    features: [
      { text: "Multiple pages", tag: "3–5 pages" },
      { text: "CMS integration + blog template" },
      { text: "3 revision rounds" },
      { text: "Delivered in 3–4 weeks" },
      { text: "Add-on: Extra pages available" },
    ],
  },
  {
    id: "custom-product",
    name: "Custom Product",
    blurb: "A complete product for your company, built end-to-end: architecture, APIs, apps and DevOps.",
    scope: "Custom scope, fixed quote",
    lead: "Everything a product needs",
    features: [
      { text: "Product architecture and system design" },
      { text: "Web apps, mobile apps and admin panels" },
      { text: "APIs, backend and databases" },
      { text: "DevOps, CI/CD and cloud hosting" },
      { text: "Built for speed, monitored for uptime" },
      { text: "AI built into your product" },
      { text: "A dedicated team on a private channel" },
    ],
  },
];

/** What Globion builds for companies. Shown on /consultancy and used in structured data, so search engines and
 *  AI assistants see the full range, not only landing pages. */
export const services: { name: string; text: string }[] = [
  { name: "Custom product development", text: "Complete products for companies, from first architecture to launch and scale." },
  { name: "Software architecture", text: "System design that holds up as users, data and teams grow." },
  { name: "APIs and backend", text: "APIs, services and databases that are fast, secure and documented." },
  { name: "DevOps and cloud", text: "CI/CD, cloud hosting, monitoring and uptime, set up and run for you." },
  { name: "Web and mobile apps", text: "Web apps, dashboards and iOS and Android apps on one codebase where it fits." },
  { name: "AI integration", text: "AI built into your product: assistants, automation and search." },
  { name: "Company sites", text: "Multi-page sites with a CMS and blog, live in 3–4 weeks." },
  { name: "Landing pages", text: "One high-converting page, live in 1–2 weeks." },
];

/** Top-nav mega menus. Each menu: columns of { label, items }, plus an optional strip at the bottom.
 *  Products are filled from content/products.ts in the Nav. */
export type MenuItem = { title: string; text: string; href: string };
export type NavMenu = { label: string; groups: { label: string; cols?: number; items: MenuItem[] }[]; foot?: { title: string; text: string; href: string } };

export const navMenus: NavMenu[] = [
  {
    label: "Products",
    groups: [], // filled from content/products.ts
    foot: { title: "All products", text: "See everything we have built on the Globion platform.", href: "/#products" },
  },
  {
    label: "Solutions",
    groups: [
      {
        label: "Websites",
        items: [
          { title: "Landing pages", text: "One high-converting page, designed and built end-to-end.", href: "/solutions/landing-pages" },
          { title: "Company sites", text: "Multi-page sites with a CMS and blog.", href: "/solutions/company-sites" },
        ],
      },
      {
        label: "Applications",
        items: [
          { title: "Web apps", text: "Dashboards, portals and SaaS products.", href: "/consultancy" },
          { title: "Mobile apps", text: "iOS and Android apps for your business.", href: "/solutions/mobile-apps" },
          { title: "Custom products", text: "Full products with APIs, DevOps and architecture.", href: "/consultancy#custom-product" },
        ],
      },
      {
        label: "AI",
        items: [
          { title: "AI assistants", text: "Chat and voice agents that know your business.", href: "/consultancy" },
          { title: "Automation", text: "Workflows that take repetitive work off your team.", href: "/consultancy" },
        ],
      },
    ],
    foot: { title: "Consultancy", text: "Tell us what you need built and get a fixed quote.", href: "/consultancy" },
  },
  {
    label: "Company",
    groups: [
      {
        label: "Company",
        items: [
          { title: "Founders", text: "The people building Globion.", href: "/company/founders" },
          { title: "Contact", text: `Write to us at ${site.email}.`, href: `mailto:${site.email}` },
        ],
      },
      {
        label: "Follow",
        cols: 2,
        items: socials.filter((s) => s.href).map((s) => ({ title: s.name, text: `Globion on ${s.name}.`, href: s.href })),
      },
    ],
  },
];

/** Five floating tiles around the "whole product stack" headline under the home hero. A tile without `src` shows as an
 *  empty placeholder until its image is added (put the file in public/hero/after-hero-animated-section/). */
export const stackTiles: { src?: string; alt: string; wide?: boolean; ratio?: number }[] = [
  { src: "/hero/after-hero-animated-section/dashboard.webp", alt: "Dashboard card: Products That Scale, 2,847, up 2.5% vs. last week", wide: true },
  { src: "/hero/after-hero-animated-section/devices.webp", alt: "Your software runs on all devices: card reader, point-of-sale screen and sales dashboard" },
  { src: "/hero/after-hero-animated-section/onboarding.webp", alt: "Support agent on a headset with a 'Welcome onboard, start assisted setup' card" },
  { src: "/hero/after-hero-animated-section/global.webp", alt: "Grid of country flags: products built for users worldwide", wide: true },
  { src: "/hero/after-hero-animated-section/analysis.webp", alt: "Globion logo over an illustrated domed rotunda under a blue sky", wide: true, ratio: 672 / 387 },
]
