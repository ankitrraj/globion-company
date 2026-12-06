import { Nav } from "@/components/layout/Nav";
import { PixelHeatmap } from "@/components/visual/PixelHeatmap";
import { seedOf } from "@/lib/palette";
import { site } from "@/content/site";

export function Hero() {
  return (
    <header className="hero">
      <Nav />
      <div className="hcopy">
        <h1>{site.tagline}</h1>
        <p>{site.description}</p>
        <div className="ctas">
          <a className="btn p" href="#products">Explore products</a>
          <a className="btn" href={`mailto:${site.email}`}>Talk to us</a>
        </div>
      </div>
      <div className="hband">
        <PixelHeatmap seed={seedOf("globion")} cell={16} />
      </div>
    </header>
  );
}
