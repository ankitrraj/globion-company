import type { Metadata } from "next";
import { SolutionPage } from "@/components/sections/SolutionPage";
import { GlassPricingHero } from "@/components/sections/GlassPricingHero";
import { plans, site } from "@/content/site";

const plan = plans.find((p) => p.name === "Company Site")!;
const onePager = plans.find((p) => p.name === "One Pager")!;
const product = plans.find((p) => p.id === "custom-product")!;
const title = `Company sites — ${site.name}`;
const description =
  "Multi-page company sites with a CMS and blog, live in 3–4 weeks, and full custom products for companies: software architecture, APIs and backend, DevOps and cloud, web and mobile apps.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["company website development", "corporate website design", "custom product development", "software architecture", "API development", "DevOps services", "web app development"],
  alternates: { canonical: "/solutions/company-sites" },
  openGraph: { type: "website", url: `${site.url}/solutions/company-sites`, siteName: site.name, title, description },
};

// Company Site includes everything in One Pager; list the plan's own points first, then the shared ones.
const shared = ["Custom design + React / Next / Tailwind build", "SEO, hosting & deployment handled", "24-hour support on a private channel"];
const features = [
  ...plan.features.map((f) => (f.tag ? `${f.text} (${f.tag})` : f.text)),
  ...onePager.features.map((f) => f.text).filter((t) => shared.includes(t)),
];

export default function CompanySitesPage() {
  return (
    <SolutionPage
      top={
        <GlassPricingHero
          label="Company sites"
          title="We Build Scalable Architecture For You"
          plan={plan.name}
          art={{ src: "/company-sites/company-sites-ribbon.webp", width: 1735, height: 848 }}
          cards={[
            {
              tab: plan.badge,
              kicker: "Live in",
              big: "3–4",
              bigUnit: "weeks",
              text: plan.blurb,
              points: plan.features.map((f) => (f.tag ? `${f.text} (${f.tag})` : f.text)),
              cta: "book",
            },
            {
              kicker: "CUSTOM PRODUCT",
              title: "Full products for companies, not just pages",
              text: product.blurb,
              points: product.features.map((f) => f.text),
              cta: "sales",
            },
          ]}
        />
      }
      hero={{
        title: "Multi-Page Company Sites, Designed And Live In 4 Weeks",
        big: "3–4",
        text: "Weeks from kick-off to a live multi-page site",
        points: ["3–5 pages", "CMS + blog template", "3 revision rounds"],
        plan: plan.name,
      }}
      image={{
        src: "/company-sites/company-sites-ribbon.webp",
        alt: "Flowing orange and red glass ribbon",
        width: 1735,
        height: 848,
        bare: true,
        fade: true,
        words: ["We build scalable", "architecture for you"],
      }}
      glow={["#ff7a1a", "#ffd23f"]}
      facts={[
        { big: "3–4 weeks", small: "From kick-off to live" },
        { big: "3–5 pages", small: "More pages as an add-on" },
        { big: "3 rounds", small: "Of revisions included" },
        { big: "Fixed", small: "One price, paid once" },
      ]}
      features={features}
      services
      cta={{ title: "Ready for a site that matches your company?", text: "Book a 30-minute call and get a fixed quote." }}
    />
  );
}
