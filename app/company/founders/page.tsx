import type { Metadata } from "next";
import Image from "next/image";
import { Nav } from "@/components/layout/Nav";
import { FooterNav } from "@/components/layout/FooterNav";
import { Footer } from "@/components/layout/Footer";
import { site, team } from "@/content/site";

const description = `Meet the founders of ${site.name}: ${team.map((m) => `${m.name}, ${m.role}`).join(" and ")}.`;

export const metadata: Metadata = {
  title: `Founders — ${site.name}`,
  description,
  alternates: { canonical: "/company/founders" },
  openGraph: { type: "website", url: `${site.url}/company/founders`, siteName: site.name, title: `Founders — ${site.name}`, description },
};

export default function FoundersPage() {
  return (
    <>
      <header className="hero"><Nav /></header>
      <main className="band">
        <div className="wrap">
          <p className="mono soft">Company</p>
          <h1 className="ptitle">Founders</h1>
          <ul className="bios">
            {team.map((m) => (
              <li key={m.name}>
                <div className="ph">
                  {m.image && <Image src={m.image} alt={`Portrait of ${m.name}`} width={960} height={1200} sizes="(max-width: 600px) 100vw, 320px" priority />}
                </div>
                <div className="bio">
                  <p className="soft">{m.role}</p>
                  <h2>{m.name}</h2>
                  {m.href && <a className="soft" href={m.href} target="_blank" rel="noopener">{m.hrefLabel ?? "Profile"} ↗</a>}
                  {m.bio && <p>{m.bio}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <FooterNav />
      <Footer />
    </>
  );
}
