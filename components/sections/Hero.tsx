import { Nav } from "@/components/layout/Nav";
import { HeroShowcase } from "@/components/sections/HeroShowcase";
import { products } from "@/content/products";
import { site } from "@/content/site";

export function Hero() {
  return (
    <header className="lhero">
      <div className="hero"><Nav /></div>
      <div className="lcopy">
        <h1>{site.tagline}</h1>
        <p>{site.description}</p>
        <a className="pill" href="#products">Explore products</a>
        <small>{products.map((p) => p.name).join(" · ")}</small>
      </div>
      <HeroShowcase />
    </header>
  );
}
