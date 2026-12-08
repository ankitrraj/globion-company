"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { GooeyInput } from "@/components/ui/gooey-input";
import { SearchSpotlight } from "@/components/search/SearchSpotlight";

/** Logo left; Products + gooey search pill right. The pill opens the Spotlight search. */
export function Nav() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="hnav">
      <a href="/" className="logo" aria-label="Globion home">
        <Image src="/brand/globion-logo-light.png" alt="Globion" width={3109} height={648} sizes="160px" priority />
      </a>
      <nav aria-label="Main">
        <a href="/#products" className="navlink">Products</a>
        <div role="search">
          <GooeyInput placeholder="Search..." onOpenChange={(o) => o && setOpen(true)} />
        </div>
      </nav>
      <SearchSpotlight open={open} onClose={close} />
    </div>
  );
}
