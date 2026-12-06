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
  { name: "LinkedIn", href: "" },
  { name: "Discord", href: "" },
  { name: "GitHub", href: "" },
  { name: "Instagram", href: "" },
  { name: "X", href: "https://x.com/ANKIT___R" },
  { name: "YouTube", href: "" },
];

/** Team row under the hero (AnimatedTooltip). Add real names, roles and photo URLs here. */
export const team: { name: string; role: string; href?: string; image?: string }[] = [
  { name: "Ankit", role: "@ANKIT___R on X", href: "https://x.com/ANKIT___R" },
  { name: "Teammate", role: "Engineering" },
  { name: "Teammate", role: "Design" },
  { name: "Teammate", role: "Product" },
  { name: "Teammate", role: "AI research" },
];
