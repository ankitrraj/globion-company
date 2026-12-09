"use client";

import { site } from "@/content/site";

type CalFn = ((...args: unknown[]) => void) & { loaded?: boolean; ns?: Record<string, CalFn>; q?: unknown[] };
declare global {
  interface Window { Cal?: CalFn }
}

const NS = "globion";

/** Cal.com's official embed loader: queues calls until embed.js arrives, then opens bookings in a popup. */
function loadCal() {
  if (window.Cal?.loaded) return;
  (function (C: Window & typeof globalThis, A: string, L: string) {
    const p = (a: CalFn, ar: unknown) => { a.q!.push(ar); };
    const d = C.document;
    C.Cal = C.Cal || (function (...ar: unknown[]) {
      const cal = C.Cal!;
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        d.head.appendChild(d.createElement("script")).src = A;
        cal.loaded = true;
      }
      if (ar[0] === L) {
        const api = (function (...a: unknown[]) { p(api, a); }) as CalFn;
        const namespace = ar[1];
        api.q = api.q || [];
        if (typeof namespace === "string") {
          cal.ns![namespace] = cal.ns![namespace] || api;
          p(cal.ns![namespace], ar);
          p(cal, ["initNamespace", namespace]);
        } else p(cal, ar);
        return;
      }
      p(cal, ar);
    } as CalFn);
  })(window, "https://app.cal.com/embed/embed.js", "init");
  window.Cal!("init", NS, { origin: "https://cal.com" });
  window.Cal!.ns![NS]("ui", { hideEventTypeDetails: false, layout: "month_view" });
}

/**
 * "Book a call" button. Opens the Cal.com booking popup for `site.cal`;
 * without JS it is a plain link to the Cal.com page. With no Cal link set it falls back to email.
 */
export function BookCall({ className, plan, children = "Book a call" }: { className?: string; plan?: string; children?: React.ReactNode }) {
  const link = site.cal;

  if (!link) {
    const subject = encodeURIComponent(plan ? `Consultancy: ${plan}` : "Consultancy");
    return <a className={className} href={`mailto:${site.email}?subject=${subject}`}>{children}</a>;
  }
  return (
    <a
      className={className}
      href={`https://cal.com/${link}`}
      target="_blank"
      rel="noopener"
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let new-tab clicks through
        e.preventDefault();
        loadCal(); // embed.js loads on first click; the loader queues this call until it arrives
        window.Cal!.ns![NS]("modal", { calLink: link, config: { layout: "month_view", ...(plan ? { notes: `Plan: ${plan}` } : {}) } });
      }}
    >
      {children}
    </a>
  );
}
