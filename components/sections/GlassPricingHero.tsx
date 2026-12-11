import Image from "next/image";
import { BookCall } from "@/components/ui/BookCall";
import { site } from "@/content/site";

export type GlassCard = {
  /** Small tab sitting on the card's top-left edge. */
  tab?: string;
  kicker: string;
  /** Large figure; when set the card shows `big` + `bigUnit`, otherwise `title`. */
  big?: string;
  bigUnit?: string;
  title?: string;
  text: string;
  points: string[];
  cta: "book" | "sales";
};

export type GlassPricingHeroProps = {
  label: string;
  title: string;
  cards: [GlassCard, GlassCard];
  /** Background artwork that sweeps across the whole section behind the cards. */
  art: { src: string; width: number; height: number };
  plan?: string;
};

function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="m6.6 10.3 2.3 2.3 4.6-4.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Pricing-style hero: centred label + headline over a full-width artwork, then two frosted-glass cards.
 * Each card has a white inner panel (kicker, figure or title, text) and a checklist below it.
 */
export function GlassPricingHero({ label, title, cards, art, plan }: GlassPricingHeroProps) {
  const salesHref = `mailto:${site.email}?subject=${encodeURIComponent(plan ? `Sales: ${plan}` : "Sales")}`;
  return (
    <div className="gph">
      <Image className="gph-art" src={art.src} alt="" width={art.width} height={art.height} sizes="130vw" priority />
      <p className="gph-label">{label}</p>
      <h1>{title}</h1>
      <div className="gph-cards">
        {cards.map((c) => (
          <article key={c.kicker} className={c.tab ? "gcard has-tab" : "gcard"}>
            {c.tab && <span className="gcard-tab">{c.tab}</span>}
            <div className="gcard-in">
              <p className="gcard-kicker">{c.kicker}</p>
              {c.big ? (
                <p className="gcard-big">{c.big}{c.bigUnit && <small>{c.bigUnit}</small>}</p>
              ) : (
                <h2 className="gcard-title">{c.title}</h2>
              )}
              <p className="gcard-text">{c.text}</p>
            </div>
            <ul>
              {c.points.map((t) => (
                <li key={t}><Check />{t}</li>
              ))}
            </ul>
            <div className="gcard-cta">
              {c.cta === "book" ? (
                <BookCall className="lpb dark" plan={plan}>
                  Book a Call
                  <span className="lpb-ic" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" /></svg>
                  </span>
                </BookCall>
              ) : (
                <a className="lpb light" href={salesHref}>Contact Sales</a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
