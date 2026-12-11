import Image from "next/image";
import { Nav } from "@/components/layout/Nav";
import { FooterNav } from "@/components/layout/FooterNav";
import { Footer } from "@/components/layout/Footer";
import { BookCall } from "@/components/ui/BookCall";
import { OfferHero, type OfferHeroProps } from "@/components/sections/OfferHero";
import { Services } from "@/components/sections/Services";

export type SolutionPageProps = {
  hero: OfferHeroProps;
  /** Replaces the default offer hero + showcase (everything under the nav) with custom content. */
  top?: React.ReactNode;
  /** Showcase image under the hero buttons, lit from behind by `glow`. `bare`: a cut-out shown without the white frame.
   *  `words`: large text laid over the image, one line top-left and one bottom-right.
   *  `fade`: soften the left and right edges (for images whose subject runs off the sides). */
  image: { src: string; alt: string; width: number; height: number; bare?: boolean; fade?: boolean; words?: [string, string] };
  glow: [string, string];
  facts: { big: string; small: string }[];
  features: string[];
  cta: { title: string; text: string };
  /** Show the "What we build for companies" service list before the closing call. */
  services?: boolean;
};

function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="m6.5 10.2 2.3 2.3 4.7-4.9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Layout shared by every /solutions/* page: offer hero, glowing showcase image, facts strip, what-you-get list, closing call. */
export function SolutionPage({ hero, top, image, glow, facts, features, cta, services }: SolutionPageProps) {
  if (top) {
    return (
      <>
        <header className="lhero gtop">
          <div className="hero"><Nav /></div>
          {top}
        </header>
        <Lower facts={facts} features={features} cta={cta} plan={hero.plan} services={services} />
      </>
    );
  }
  return (
    <>
      <header className="lhero">
        <div className="hero"><Nav /></div>
        <OfferHero {...hero} />
        <div className="show">
          <div className="glow" aria-hidden="true">
            <i style={{ backgroundColor: glow[0] }} />
            <i style={{ backgroundColor: glow[1] }} />
          </div>
          <div className={["solimg", image.bare && "bare", image.fade && "fade"].filter(Boolean).join(" ")}>
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 700px) 90vw, 1120px" priority />
            {image.words && (
              <p className="solwords">
                <span>{image.words[0]}</span> <span>{image.words[1]}</span>
              </p>
            )}
          </div>
        </div>
      </header>

      <Lower facts={facts} features={features} cta={cta} plan={hero.plan} services={services} />
    </>
  );
}

function Lower({ facts, features, cta, plan, services }: Pick<SolutionPageProps, "facts" | "features" | "cta" | "services"> & { plan?: string }) {
  return (
    <>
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
              {features.map((f) => (
                <li key={f}><Check /><strong>{f}</strong></li>
              ))}
            </ul>
          </section>

          {services && <Services />}

          <section className="scta">
            <h2>{cta.title}</h2>
            <p>{cta.text}</p>
            <div className="lpbtns">
              <BookCall className="lpb dark" plan={plan}>
                Book a Call
                <span className="lpb-ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" /></svg>
                </span>
              </BookCall>
              <a className="lpb light" href="/consultancy#pricing">See Pricing</a>
            </div>
          </section>
        </div>
      </main>
      <FooterNav />
      <Footer />
    </>
  );
}
