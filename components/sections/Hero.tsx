import { Nav } from "@/components/layout/Nav";
import { HeroShowcase } from "@/components/sections/HeroShowcase";
import { OfferHero } from "@/components/sections/OfferHero";

/** Home hero: headline, flame offer card and the two call buttons, then the product carousel. */
export function Hero() {
  return (
    <header className="lhero">
      <div className="hero"><Nav /></div>
      <OfferHero
        title="AI-Native Products And Websites, Built On One Platform That Scales"
        big="4"
        text="AI products built and run on our own platform"
        points={["Websites live in 1–2 weeks", "Fixed price, paid once", "AI built into your product"]}
        image={{ src: "/landing-all/globion-character-cut.png", alt: "Globion team member in a Globion sweatshirt, pointing at the offer", width: 760, height: 675 }}
      />
      <HeroShowcase />
    </header>
  );
}
