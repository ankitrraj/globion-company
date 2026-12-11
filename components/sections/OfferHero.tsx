import Image from "next/image";
import { BookCall } from "@/components/ui/BookCall";
import { site } from "@/content/site";

export type OfferHeroProps = {
  title: string;
  /** Large figure on the left of the card, e.g. "1–2". */
  big: string;
  /** Optional struck-through figure shown after `big`. */
  was?: string;
  text: string;
  points: string[];
  /** Picture on the right of the card; it rises above the card's top edge. */
  image?: { src: string; alt: string; width: number; height: number };
  /** Plan name passed to Cal.com and the sales email subject. */
  plan?: string;
};

/** Brush-stroke tick (public/landing-all/check.png), drawn as a CSS mask so it takes the card's text colour. */
function Tick() {
  return <i className="lpc-tick" aria-hidden="true" />;
}

/** Headline, flame offer card, then "Book a Call" and "Contact Sales". Used on the home page and solution pages. */
export function OfferHero({ title, big, was, text, points, image, plan }: OfferHeroProps) {
  const subject = encodeURIComponent(plan ? `Sales: ${plan}` : "Sales");
  return (
    <div className="lph">
      <h1>{title}</h1>
      <div className={image ? "lpcard has-img" : "lpcard"}>
        <div className="lpc-top">
          <strong className="lpc-big">{big}</strong>
          {was && <s className="lpc-was">{was}</s>}
          <p>{text}</p>
        </div>
        <ul>
          {points.map((t) => (
            <li key={t}><Tick />{t}</li>
          ))}
        </ul>
        {image && <Image className="lpc-img" src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="320px" priority />}
      </div>
      <div className="lpbtns">
        <BookCall className="lpb dark" plan={plan}>
          Book a Call
          <span className="lpb-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" /></svg>
          </span>
        </BookCall>
        {/* TODO: point to the sales form once it exists */}
        <a className="lpb light" href={`mailto:${site.email}?subject=${subject}`}>Contact Sales</a>
      </div>
    </div>
  );
}
