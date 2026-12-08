import Image from "next/image";
import { HeatGradient } from "@/components/visual/HeatGradient";
import { SocialIcons } from "@/components/layout/SocialIcons";
import { products } from "@/content/products";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="foot" id="contact">
      <div className="fgrad"><HeatGradient /></div>
      <div className="fin">
        <div>
          <h2>Build with Globion.</h2>
          <div className="ctas"><a className="btn p" href={`mailto:${site.email}`}>Talk to us</a></div>
        </div>
        <div>
          <b>Products</b>
          <ul>{products.map((p) => <li key={p.slug}>{p.url ? <a href={p.url} target="_blank" rel="noopener">{p.name}</a> : <a href={`/#${p.slug}`}>{p.name}</a>}</li>)}</ul>
        </div>
        <div>
          <b>Contact</b>
          <ul><li><a href={`mailto:${site.email}`}>{site.email}</a></li></ul>
        </div>
      </div>
      <div className="fbot">
        <SocialIcons />
        <div className="word" aria-hidden="true">
          <Image src="/brand/globion-logo.png" alt="" width={3109} height={648} sizes="(max-width: 600px) 90vw, 70vw" />
          <small>technologies</small></div>
      </div>
      <div className="legal"><span>© {new Date().getFullYear()} {site.name}</span><span>{site.url.replace("https://", "")}</span></div>
    </footer>
  );
}
