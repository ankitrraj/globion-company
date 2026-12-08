// Site-wide content. Edit here, not in components.

export const site = {
  name: "Globion Technologies",
  shortName: "globion",
  url: "https://globion.co",
  tagline: "A platform that scales.",
  description:
    "Globion builds AI-native products like EnglishPersonAI, AICampz, LexaBook and AR Mail on one platform, made to serve thousands of people at once.",
  email: "support@globion.co",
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
    links: [{ label: "Start a project", href: `mailto:${site.email}?subject=Consultancy` }],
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
