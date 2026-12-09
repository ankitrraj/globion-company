"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { GooeyInput } from "@/components/ui/gooey-input";
import { SearchSpotlight } from "@/components/search/SearchSpotlight";
import { BookCall } from "@/components/ui/BookCall";
import { navMenus, type NavMenu } from "@/content/site";
import { products, statusLabel } from "@/content/products";

const live = products.filter((p) => p.status === "live");
const next = products.filter((p) => p.status !== "live");
const productItem = (p: (typeof products)[number]) => ({
  title: p.status === "live" ? p.name : `${p.name} · ${statusLabel[p.status]}`,
  text: p.line,
  href: p.url ?? `/#${p.slug}`,
});

const menus: NavMenu[] = navMenus.map((m) =>
  m.label === "Products"
    ? { ...m, groups: [{ label: "Live now", items: live.map(productItem) }, { label: "In the works", items: next.map(productItem) }].filter((g) => g.items.length) }
    : m,
);

const external = (href: string) => /^https?:/.test(href);

/**
 * Logo, menu triggers and Pricing on the left; search pill and "Book a call" on the right.
 * Menus open on hover or click and drop a full-width panel under the bar. The pill opens the Spotlight search.
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const close = useCallback(() => setOpen(false), []);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Small delay on hover so sweeping the pointer across the bar does not flash every panel.
  const hover = (label: string | null) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setMenu(label), label ? 80 : 160);
  };

  const current = menus.find((m) => m.label === menu);

  return (
    <div className="hnav" onPointerLeave={(e) => e.pointerType === "mouse" && hover(null)}>
      <a href="/" className="logo" aria-label="Globion home">
        <Image src="/brand/globion-logo.png" alt="Globion" width={3109} height={648} sizes="160px" priority />
      </a>
      <nav aria-label="Main" className="nl">
        {menus.map((m) => (
          <button
            key={m.label}
            type="button"
            className="navlink nmt"
            aria-expanded={menu === m.label}
            aria-controls="nav-panel"
            onPointerEnter={(e) => e.pointerType === "mouse" && hover(m.label)}
            onClick={() => { window.clearTimeout(hoverTimer.current); setMenu(menu === m.label ? null : m.label); }}
          >
            {m.label}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </button>
        ))}
        <a href="/consultancy#pricing" className="navlink" onPointerEnter={(e) => e.pointerType === "mouse" && hover(null)}>Pricing</a>
      </nav>
      <div className="nr" onPointerEnter={(e) => e.pointerType === "mouse" && hover(null)}>
        <div role="search">
          <GooeyInput placeholder="Search..." onOpenChange={(o) => o && setOpen(true)} />
        </div>
        <span className="nsep" aria-hidden="true" />
        <BookCall className="ncta" />
      </div>

      {current && (
        <div id="nav-panel" className="mega" onPointerEnter={() => window.clearTimeout(hoverTimer.current)}>
          <div className="mgrid">
            {current.groups.map((g) => (
              <section key={g.label} className="mcol" style={{ "--cols": g.cols ?? Math.min(2, Math.ceil(g.items.length / 3)) } as React.CSSProperties}>
                <h2>{g.label}</h2>
                <ul>
                  {g.items.map((it) => (
                    <li key={it.title}>
                      <a href={it.href} {...(external(it.href) ? { target: "_blank", rel: "noopener" } : {})} onClick={() => setMenu(null)}>
                        <strong>{it.title}</strong>
                        <span>{it.text}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          {current.foot && (
            <a className="mfoot" href={current.foot.href} onClick={() => setMenu(null)}>
              <strong>{current.foot.title} <span aria-hidden="true">→</span></strong>
              <span>{current.foot.text}</span>
            </a>
          )}
        </div>
      )}
      <SearchSpotlight open={open} onClose={close} />
    </div>
  );
}
