import type { Metadata } from "next";
import { SolutionPage } from "@/components/sections/SolutionPage";
import { site } from "@/content/site";

// TODO(content): timelines, scope and tech below are placeholders until Globion confirms its mobile offer.
const title = `Mobile apps — ${site.name}`;
const description = "iOS and Android apps, designed, built and launched on the App Store and Play Store by one team. Fixed scope, fixed price.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/solutions/mobile-apps" },
  openGraph: { type: "website", url: `${site.url}/solutions/mobile-apps`, siteName: site.name, title, description, images: ["/mobile-dev/mobile-apps.jpg"] },
};

export default function MobileAppsPage() {
  return (
    <SolutionPage
      hero={{
        title: "iOS And Android Apps, Designed And Launched By One Team",
        big: "2",
        text: "Platforms, iOS and Android, built and shipped together",
        points: ["Fixed scope, fixed price", "Store launch handled", "Support after launch"],
        plan: "Mobile app",
      }}
      image={{
        src: "/mobile-dev/mobile-apps-cut.webp",
        alt: "Five smartphones side by side, iPhone and Android, each showing a wildlife wallpaper",
        width: 1271,
        height: 790,
        bare: true,
      }}
      glow={["#6fcf5b", "#4f8dff"]}
      facts={[
        { big: "iOS + Android", small: "Both stores, one team" },
        { big: "Fixed", small: "Scope and price agreed upfront" },
        { big: "Store-ready", small: "Listing, review and launch handled" },
        { big: "24 hours", small: "Support on a private channel" },
      ]}
      features={[
        "Custom app design (UI/UX)",
        "iOS and Android builds",
        "Backend, APIs and admin panel",
        "Push notifications and analytics",
        "App Store & Play Store submission",
        "Support on a private channel after launch",
      ]}
      cta={{ title: "Have an app idea?", text: "Book a 30-minute call and get a fixed quote." }}
    />
  );
}
