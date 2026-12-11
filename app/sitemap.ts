import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/company/founders`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/consultancy`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/solutions/landing-pages`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/solutions/mobile-apps`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/solutions/company-sites`, changeFrequency: "monthly", priority: 0.7 },
  ];
}
