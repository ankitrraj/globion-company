"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { stackTiles } from "@/content/site";

/** Where each tile starts on the ellipse around the headline (degrees, 0 = right, 90 = down)
 *  and how it lies in the final stack (tilt in degrees, x offset in vw). */
const LAYOUT = [
  { a: 240, tilt: -11, sx: -3.2 },
  { a: 305, tilt: -5, sx: -1.4 },
  { a: 180, tilt: 4, sx: 0.4 },
  { a: 115, tilt: 9, sx: 2 },
  { a: 40, tilt: 14, sx: 3.4 },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * Scroll-driven band under the home hero, on the flame-arcs background.
 * The section is pinned while you scroll through it:
 *   1. the tiles orbit around the headline, passing behind its frosted backdrop;
 *   2. they gather into a fanned stack under the headline;
 *   3. the headline lifts up to make room.
 * Scroll progress is written to three CSS variables (--po orbit, --cv gather, --hu lift); CSS does the geometry.
 * With reduced motion the section is not pinned and the tiles stay in their starting ring.
 */
export function ArcsBand() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = clamp01(-r.top / Math.max(1, r.height - window.innerHeight));
      el.style.setProperty("--po", p.toFixed(4));
      el.style.setProperty("--cv", smooth(0.5, 0.82, p).toFixed(4));
      el.style.setProperty("--hu", smooth(0.78, 1, p).toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className="stk" aria-labelledby="stack-h">
      <div className="stk-pin">
        <h2 id="stack-h"><span>The whole product stack, built by one team.</span></h2>
        <ul className="stk-tiles">
          {stackTiles.map((t, i) => {
            const l = LAYOUT[i % LAYOUT.length];
            return (
              <li
                key={i}
                className={`stk-t${t.src ? "" : " empty"}${t.wide ? " wide" : ""}`}
                style={{ ...(t.ratio ? { aspectRatio: t.ratio } : {}), "--a": `${l.a}deg`, "--tilt": `${l.tilt}deg`, "--sx": `${l.sx}vw`, zIndex: i + 1 } as React.CSSProperties}
              >
                {t.src ? <Image src={t.src} alt={t.alt} width={640} height={Math.round(640 / (t.ratio ?? (t.wide ? 1458 / 1079 : 1)))} sizes="(max-width: 700px) 30vw, 13vw" /> : <span aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
