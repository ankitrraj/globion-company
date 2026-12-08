import Image from "next/image";
import { products, statusLabel } from "@/content/products";
import { footerNav } from "@/content/site";

/** Ink block that sits flush on top of the footer: logo left, accordion right. Native <details>, no JS. */
export function FooterNav() {
  const groups = footerNav.map((g) =>
    g.title === "Products"
      ? { ...g, links: products.map((p) => ({ label: p.name, href: p.url, tag: p.url ? undefined : statusLabel[p.status] })) }
      : { ...g, links: g.links.map((l) => ({ ...l, tag: l.href ? undefined : "Soon" })) },
  );
  return (
    <nav className="fnav" aria-label="Site">
      <div className="wrap">
        <a href="/" className="logo" aria-label="Globion home">
          <Image src="/brand/globion-logo-light.png" alt="Globion" width={3109} height={648} sizes="180px" />
        </a>
        <div className="acc">
          {groups.map((g) => (
            <details key={g.title} name="fnav">
              <summary>
                {g.title}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <div className="accb">
                {g.note && <p>{g.note}</p>}
                <ul>
                  {g.links.map((l) => (
                    <li key={l.label}>
                      {l.href ? (
                        <a href={l.href} {...(/^https?:/.test(l.href) && { target: "_blank", rel: "noopener" })}>{l.label}</a>
                      ) : (
                        <span>{l.label} <em className="mono">{l.tag}</em></span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </nav>
  );
}
