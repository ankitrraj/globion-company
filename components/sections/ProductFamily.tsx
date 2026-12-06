import { PixelHeatmap } from "@/components/visual/PixelHeatmap";
import { products, statusLabel } from "@/content/products";
import { seedOf } from "@/lib/palette";

export function ProductFamily() {
  return (
    <section className="band" id="products" aria-labelledby="products-title">
      <div className="wrap">
        <div className="row">
          <h2 id="products-title">Product family</h2>
          <p className="mono soft">Each product&apos;s heatmap is seeded from its name</p>
        </div>
        <div className="tiles">
          {products.map((p) => {
            const body = (
              <>
                <div className="hm"><PixelHeatmap seed={seedOf(p.name)} cell={14} /></div>
                <h3>{p.name}</h3>
                <p>{p.line}</p>
                <div className="mono">{statusLabel[p.status]}</div>
              </>
            );
            return (
              <article className="tile" key={p.slug} id={p.slug}>
                {p.url ? <a href={p.url} target="_blank" rel="noopener">{body}</a> : body}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
