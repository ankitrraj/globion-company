import type { Metadata } from "next";
import { SolutionPage } from "@/components/sections/SolutionPage";
import { plans, site } from "@/content/site";

const plan = plans.find((p) => p.name === "One Pager")!;
const title = `Landing pages — ${site.name}`;
const description = "A custom landing page, designed and built in React, Next.js and Tailwind. Live in 1–2 weeks at a fixed price.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/solutions/landing-pages" },
  openGraph: { type: "website", url: `${site.url}/solutions/landing-pages`, siteName: site.name, title, description, images: ["/solutions/landing-pages.jpg"] },
};

export default function LandingPagesPage() {
  return (
    <SolutionPage
      hero={{
        title: "High-Converting Landing Pages, Designed And Live In 2 Weeks",
        big: "1–2",
        text: "Weeks from kick-off to a live, high-converting page",
        points: ["Fixed price, paid once", "2 revision rounds", "SEO & hosting handled"],
        plan: plan.name,
      }}
      image={{
        src: "/solutions/landing-pages.jpg",
        alt: "Build high-converting landing pages: example UI cards for a wallet, payments and a virtual card",
        width: 1731,
        height: 909,
      }}
      glow={["#ff6f8e", "#62d4ff"]}
      facts={[
        { big: "1–2 weeks", small: "From kick-off to live" },
        { big: "2 rounds", small: "Of revisions included" },
        { big: "24 hours", small: "Support on a private channel" },
        { big: "Fixed", small: "One price, paid once" },
      ]}
      features={plan.features.map((f) => f.text)}
      cta={{ title: "Have a product to launch?", text: "Book a 30-minute call and get a fixed quote." }}
    />
  );
}
