// One entry per product. Adding a product here adds its tile, its search result and its sitemap entry.
// The one-liners are placeholders until the real copy arrives.

export type Product = {
  slug: string;
  name: string;
  line: string;
  status: "live" | "beta" | "soon";
  url?: string;
};

export const products: Product[] = [
  { slug: "englishpersonai", name: "EnglishPersonAI", line: "Practise spoken English with an AI partner.", status: "live", url: "https://englishpersonai.com" },
  { slug: "aicampz", name: "AICampz", line: "AI-led learning camps and courses.", status: "live", url: "https://aicampz.com" },
  { slug: "lexabook", name: "LexaBook", line: "Read, write and study with AI.", status: "beta", url: "https://lexabook.me" },
  { slug: "ar-mail", name: "AR Mail", line: "Email that drafts and sorts itself.", status: "soon" },
];

export const statusLabel: Record<Product["status"], string> = {
  live: "Live",
  beta: "Beta",
  soon: "Coming soon",
};
