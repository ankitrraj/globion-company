"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { heroSlides as slides } from "@/content/site";
import { prefersReducedMotion } from "@/lib/palette";

const N = slides.length;
const mod = (v: number) => ((v % N) + N) % N;

/**
 * Hero carousel: the centre slide is sharp, its neighbours peek in blurred, and the glow
 * behind takes the colours of the centre slide. Advances every 1.3s and does not stop on hover; only a hidden
 * tab, reduced motion, or the pause button stop it.
 * `at` keeps counting up, and slots are keyed by that running index, so a slide always
 * enters from the right instead of sweeping back across the stage.
 */
export function HeroShowcase() {
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const cur = slides[mod(at)];

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const t = setInterval(() => !document.hidden && setAt((v) => v + 1), 1300);
    return () => clearInterval(t);
  }, [paused]);

  const goTo = (k: number) => setAt((v) => v + ((k - mod(v) + N + Math.floor(N / 2)) % N) - Math.floor(N / 2));

  return (
    <section
      className="show"
      aria-roledescription="carousel"
      aria-label="Globion products"
    >
      <div className="glow" aria-hidden="true">
        <i style={{ backgroundColor: cur.glow[0] }} />
        <i style={{ backgroundColor: cur.glow[1] }} />
      </div>
      <div className="stage">
        {[-2, -1, 0, 1, 2].map((o) => {
          const v = at + o;
          const s = slides[mod(v)];
          const img = <Image src={s.src} alt={o === 0 ? s.alt : ""} width={1760} height={880} sizes="(max-width: 700px) 90vw, 1120px" priority={v === 0} />;
          return (
            <div className="slide" key={v} data-o={o} aria-hidden={o !== 0}>
              {o === 0 && s.href ? <a href={s.href} target="_blank" rel="noopener">{img}</a> : img}
            </div>
          );
        })}
      </div>
      <div className="dots">
        <button type="button" className="pp" aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused((p) => !p)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">{paused ? <path d="M5 3l8 5-8 5z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}</svg>
        </button>
        {slides.map((s, k) => (
          <button type="button" key={s.src} aria-label={`Show ${s.name}`} aria-current={k === mod(at)} onClick={() => goTo(k)} />
        ))}
      </div>
    </section>
  );
}
