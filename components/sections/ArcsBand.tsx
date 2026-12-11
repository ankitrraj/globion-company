/**
 * Band between the hero and the product family: white with two flame glows at the sides and two thin arcs
 * (public/landing-all/flame-arcs.jpg). Content for it comes later; children render centred on top.
 */
export function ArcsBand({ children }: { children?: React.ReactNode }) {
  return (
    <section className="arcs" aria-hidden={children ? undefined : true}>
      {children && <div className="wrap">{children}</div>}
    </section>
  );
}
