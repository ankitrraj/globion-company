"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { products, statusLabel } from "@/content/products";
import { site, socials, team } from "@/content/site";
import { gradient, heat } from "@/lib/palette";

type Item = { group: string; title: string; meta: string; href: string; color?: string };

function buildItems(): Item[] {
  const x = socials.find((s) => s.name === "X" && s.href);
  return [
    ...products.map((p, i) => ({
      group: "Products",
      title: p.name,
      meta: `${statusLabel[p.status]} · ${p.line}`,
      href: p.url ?? "#products",
      color: heat[(i + 1) % 5],
    })),
    ...team.map((m) => ({ group: "People", title: m.name, meta: m.role, href: "/company/founders", color: heat[3] })),
    { group: "Connect", title: "Email support", meta: site.email, href: `mailto:${site.email}`, color: gradient[3] },
    ...(x ? [{ group: "Connect", title: "Globion on X", meta: x.href.replace(/^https?:\/\//, ""), href: x.href, color: "#e8e2d8" }] : []),
  ];
}

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

/**
 * Mac Spotlight-style search over the whole screen.
 * Keys: Cmd/Ctrl+K anywhere, Up/Down, Enter, Tab cycles filter, Backspace clears chip, Esc closes.
 */
export function SearchSpotlight({ open, onClose }: { open: boolean; onClose: () => void }) {
  const items = useMemo(buildItems, []);
  const groups = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.group)))], [items]);
  const [q, setQ] = useState("");
  const [group, setGroup] = useState("All");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const list = useMemo(() => {
    const v = q.trim().toLowerCase();
    return items.filter(
      (i) => (group === "All" || i.group === group) && (!v || `${i.title} ${i.meta} ${i.group}`.toLowerCase().includes(v)),
    );
  }, [items, q, group]);
  const active = Math.min(sel, Math.max(0, list.length - 1));

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    setQ("");
    setGroup("All");
    setSel(0);
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      lastFocus.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    document.getElementById(`spo${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, list]);

  const go = useCallback(
    (i: number) => {
      const it = list[i];
      if (!it) return;
      onClose();
      if (isExternal(it.href)) {
        if (it.href.startsWith("mailto:")) window.location.href = it.href;
        else window.open(it.href, "_blank", "noopener");
      } else {
        // "#id" scrolls when the section is on this page; otherwise go to the home page (or the given path).
        const el = it.href.startsWith("#") ? document.querySelector(it.href) : null;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (el) setTimeout(() => el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }), 0);
        else window.location.href = it.href.startsWith("#") ? `/${it.href}` : it.href;
      }
    },
    [list, onClose],
  );

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const n = Math.max(1, list.length);
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((active + 1) % n); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((active - 1 + n) % n); }
    else if (e.key === "Enter") { e.preventDefault(); go(active); }
    else if (e.key === "Escape") { e.preventDefault(); onClose(); }
    else if (e.key === "Tab") {
      e.preventDefault();
      const i = groups.indexOf(group);
      setGroup(groups[(i + (e.shiftKey ? -1 : 1) + groups.length) % groups.length]);
      setSel(0);
    } else if (e.key === "Backspace" && !q && group !== "All") setGroup("All");
  };

  if (!open || typeof document === "undefined") return null;

  let lastGroup = "";
  return createPortal(
    <div className="sp" role="dialog" aria-modal="true" aria-label="Search Globion" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="spp">
        <div className="spi">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          {group !== "All" && <span className="spc">{group}</span>}
          <input
            ref={inputRef}
            type="search"
            autoComplete="off"
            enterKeyHint="go"
            placeholder="Search products, people, contact"
            role="combobox"
            aria-expanded="true"
            aria-controls="spl"
            aria-autocomplete="list"
            aria-activedescendant={list.length ? `spo${active}` : undefined}
            value={q}
            onChange={(e) => { setQ(e.target.value); setSel(0); }}
            onKeyDown={onKey}
          />
        </div>
        <div className="spt">
          {groups.map((g) => (
            <button key={g} type="button" tabIndex={-1} aria-pressed={g === group} onClick={() => { setGroup(g); setSel(0); inputRef.current?.focus(); }}>
              {g}
            </button>
          ))}
        </div>
        <div className="spl" id="spl" role="listbox" aria-label="Results" ref={listRef}>
          {list.length === 0 ? (
            <div className="spe">No results for “{q}”</div>
          ) : (
            list.map((it, i) => {
              const head = it.group !== lastGroup ? (lastGroup = it.group) : null;
              return (
                <div key={`${it.group}-${it.title}`}>
                  {head && <div className="spg" role="presentation">{head}</div>}
                  <a
                    className="spr"
                    role="option"
                    id={`spo${i}`}
                    href={it.href}
                    tabIndex={-1}
                    aria-selected={i === active}
                    onMouseMove={() => i !== active && setSel(i)}
                    onClick={(e) => { e.preventDefault(); go(i); }}
                  >
                    <span className="ic" style={{ background: it.color ?? "#1d1a17", color: it.color ? "#0B0503" : "#faf6f0" }}>
                      {it.title[0]}
                    </span>
                    <span>
                      <b>{it.title}</b>
                      <small>{it.meta}</small>
                    </span>
                  </a>
                </div>
              );
            })
          )}
        </div>
        <div className="spf">
          <span><kbd>↑</kbd> <kbd>↓</kbd> to move</span>
          <span><kbd>↵</kbd> to open</span>
          <span><kbd>tab</kbd> to change filter</span>
          <span><kbd>esc</kbd> to close</span>
          <span><kbd>⌘K</kbd> / <kbd>Ctrl K</kbd> anywhere</span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
