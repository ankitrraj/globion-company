import type { Metadata, Viewport } from "next";
import { Archivo, DM_Sans, IBM_Plex_Mono, Wix_Madefor_Display } from "next/font/google";
import { services, site, socials, team } from "@/content/site";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const heroSans = Wix_Madefor_Display({ subsets: ["latin"], variable: "--font-hero", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: "500", variable: "--font-plex-mono", display: "swap" });

const title = `${site.name} — ${site.tagline.replace(/\.$/, "")}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: site.url, siteName: site.name, title, description: site.description },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0b0503", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      email: site.email,
      logo: `${site.url}/brand/globion-logo.png`,
      slogan: site.tagline,
      description: `${site.description} Globion also builds full custom products for companies: software architecture, APIs and backend, DevOps and cloud, web and mobile apps, and AI integration.`,
      knowsAbout: services.map((sv) => sv.name),
      founder: team.map((m) => ({
        "@type": "Person",
        name: m.name,
        jobTitle: m.role,
        ...(m.image && { image: site.url + m.image }),
        ...(m.href && { sameAs: [m.href] }),
      })),
      sameAs: socials.filter((s) => s.href).map((s) => s.href),
    },
    { "@type": "WebSite", name: site.name, url: site.url },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable} ${heroSans.variable} ${dmSans.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
