"use client";

import { useEffect, useRef } from "react";
import { heat, prefersReducedMotion, valueNoise } from "@/lib/palette";

type Props = {
  seed: number;
  /** Cell size in CSS px. */
  cell?: number;
  className?: string;
};

/** Draws one glyph per heat level: cross, dot, H-bar, slash, slash. */
function glyph(x: CanvasRenderingContext2D, k: number, cx: number, cy: number, s: number) {
  const q = s * 0.22;
  x.beginPath();
  if (k === 0) {
    x.fillRect(cx - q, cy - q * 0.35, q * 2, q * 0.7);
    x.fillRect(cx - q * 0.35, cy - q, q * 0.7, q * 2);
  } else if (k === 1) {
    x.arc(cx, cy, q * 0.7, 0, Math.PI * 2);
    x.fill();
  } else if (k === 2) {
    x.fillRect(cx - q, cy - q, q * 0.6, q * 2);
    x.fillRect(cx + q * 0.4, cy - q, q * 0.6, q * 2);
    x.fillRect(cx - q, cy - q * 0.2, q * 2, q * 0.4);
  } else {
    x.lineWidth = Math.max(1.5, s * 0.12);
    x.lineCap = "round";
    x.moveTo(cx - q, cy + q);
    x.lineTo(cx + q, cy - q);
    x.stroke();
  }
}

/**
 * Glyph-stamped pixel heatmap. Ticks at ~6 fps (stepped, like data updating),
 * only while on screen and the tab is visible. Static under reduced motion.
 */
export function PixelHeatmap({ seed, cell = 14, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const n = valueNoise(seed);
    const still = prefersReducedMotion();
    let visible = false;
    let raf = 0;
    let last = 0;
    const t0 = performance.now();

    const draw = (time: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = c.clientWidth, H = c.clientHeight;
      if (!W || !H) return;
      if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) {
        c.width = Math.round(W * dpr);
        c.height = Math.round(H * dpr);
      }
      const cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
      const tk = Math.floor(time * 3) * 0.06;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(11,5,3,.85)";
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const v = n(i * 0.13 + tk, j * 0.17) * 0.7 + n(i * 0.41, j * 0.41 + tk * 0.5) * 0.3;
          const k = Math.min(4, Math.floor(v * 5.2));
          ctx.fillStyle = heat[k];
          ctx.fillRect(i * cell, j * cell, cell - 1, cell - 1);
          ctx.fillStyle = "rgba(11,5,3,.82)";
          glyph(ctx, k, i * cell + cell / 2 - 0.5, j * cell + cell / 2 - 0.5, cell);
        }
      }
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (now - last > 160) {
        last = now;
        draw((now - t0) / 1000);
      }
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!still && !raf) raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) {
          draw(still ? 12 : (performance.now() - t0) / 1000);
          start();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(c);
    const ro = new ResizeObserver(() => draw(still ? 12 : (performance.now() - t0) / 1000));
    ro.observe(c);
    const onVis = () => start();
    document.addEventListener("visibilitychange", onVis);

    return () => {
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [seed, cell]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
