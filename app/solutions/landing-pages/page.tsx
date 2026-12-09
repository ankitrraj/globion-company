import type { Metadata } from "next";
import Image from "next/image";
import { Nav } from "@/components/layout/Nav";
import { FooterNav } from "@/components/layout/FooterNav";
import { Footer } from "@/components/layout/Footer";
import { BookCall } from "@/components/ui/BookCall";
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

const facts = [
  { big: "1–2 weeks", small: "From kick-off to live" },
  { big: "2 rounds", small: "Of revisions included" },
  { big: "24 hours", small: "Support on a private channel" },
  { big: "Fixed", small: "One price, paid once" },
];

function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="m6.5 10.2 2.3 2.3 4.7-4.9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function LandingPagesPage() {
  return (
    <>
      <header className="lhero">
        <div className="hero"><Nav /></div>
        <div className="lcopy">
          <h1>Landing pages</h1>
          <p>Designed, built and live in 1–2 weeks. Fixed price.</p>
          <div className="lctas">
            <BookCall className="pill" plan={plan.name} />
            <a className="pill ghost" href="/consultancy#pricing">See pricing</a>
          </div>
        </div>
        <div className="show">
          <div className="glow" aria-hidden="true">
            <i style={{ backgroundColor: "#ff6f8e" }} />
            <i style={{ backgroundColor: "#62d4ff" }} />
          </div>
          <div className="solimg">
            <Image
              src="/solutions/landing-pages.jpg"
              alt="Build high-converting landing pages: example UI cards for a wallet, payments and a virtual card"
              width={1731}
              height={909}
              sizes="(max-width: 700px) 90vw, 1120px"
              priority
            />
          </div>
        </div>
      </header>

      <main className="band sol">
        <div className="wrap">
          <ul className="sfacts">
            {facts.map((f) => (
              <li key={f.big}>
                <strong>{f.big}</strong>
                <span>{f.small}</span>
              </li>
            ))}
          </ul>

          <section className="sinc" aria-labelledby="inc-h">
            <h2 id="inc-h">What you get</h2>
            <ul>
              {plan.features.map((f) => (
                <li key={f.text}><Check /><strong>{f.text}</strong></li>
              ))}
            </ul>
          </section>

          <section className="scta">
            <h2>Have a product to launch?</h2>
            <p>Book a 30-minute call and get a fixed quote.</p>
            <div className="lctas">
              <BookCall className="pill" plan={plan.name} />
              <a className="pill ghost" href="/consultancy#pricing">See pricing</a>
            </div>
          </section>
        </div>
      </main>
      <FooterNav />
      <Footer />
    </>
  );
}
