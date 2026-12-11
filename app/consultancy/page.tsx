import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { FooterNav } from "@/components/layout/FooterNav";
import { Footer } from "@/components/layout/Footer";
import { BookCall } from "@/components/ui/BookCall";
import { Services } from "@/components/sections/Services";
import { plans, services, site } from "@/content/site";

const title = `Pricing and custom product development — ${site.name}`;
const description =
  "Globion builds full products for companies, not just pages: software architecture, APIs and backend, DevOps and cloud, web and mobile apps, and AI integration. Landing pages and company sites too. Fixed quotes.";

// Structured data: the services Globion sells, so search engines and AI assistants can list them accurately.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: `${site.url}/consultancy`,
  email: site.email,
  description,
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Product and software development services",
    itemListElement: services.map((sv) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: sv.name, description: sv.text, provider: { "@type": "Organization", name: site.name, url: site.url } },
    })),
  },
};

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "custom product development",
    "software development company",
    "end-to-end product development",
    "software architecture",
    "API development",
    "backend development",
    "DevOps services",
    "cloud infrastructure",
    "web app development",
    "mobile app development",
    "AI integration",
    "landing page design",
    "company website development",
  ],
  alternates: { canonical: "/consultancy" },
  openGraph: { type: "website", url: `${site.url}/consultancy`, siteName: site.name, title, description },
};

function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="m6.5 10.2 2.3 2.3 4.7-4.9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ConsultancyPage() {
  return (
    <>
      <header className="hero"><Nav /></header>
      <main className="band">
        <div className="wrap">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
          <p className="mono soft">Pricing</p>
          <h1 className="ptitle">We build full products, not just pages.</h1>
          <p className="plead soft">
            Landing pages and company sites, and complete products for companies: the architecture, APIs, apps, DevOps and cloud they run on.
            Built end-to-end by the team behind {site.name}, fast and monitored for uptime. Pick a plan, book a call, and get a fixed quote.
          </p>

          <section id="pricing" className="pricing" aria-labelledby="pricing-h">
            <h2 id="pricing-h" className="mono soft">Pricing</h2>
            <div className="plans">
              {plans.map((p) => (
                <article key={p.name} id={p.id} className={p.featured ? "plan feat" : "plan"}>
                  <div className="pbody">
                    <div className="phead">
                      <h3>{p.name}</h3>
                      {p.badge && <span className="badge">{p.badge}</span>}
                    </div>
                    <p className="pblurb">{p.blurb}</p>
                    <p className="pscope">{p.scope ?? "Fixed scope, one-time payment"}</p>
                    <p className="pprice">Talk to us</p>
                    {p.lead && <p className="mono plead2">{p.lead}</p>}
                    <ul>
                      {p.features.map((f) => (
                        <li key={f.text}>
                          <Check />
                          <span>{f.text}{f.tag && <em>{f.tag}</em>}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <BookCall className="pcta" plan={p.name} />
                </article>
              ))}
            </div>
            <p className="pnote soft">
              Fixed scope, fixed price. No hourly billing, no surprises. Book a call and we will send you a quote. We only take on a handful of builds each month.
            </p>
          </section>

          <Services />
        </div>
      </main>
      <FooterNav />
      <Footer />
    </>
  );
}
