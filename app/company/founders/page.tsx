import type { Metadata } from "next";
import Image from "next/image";
import { Nav } from "@/components/layout/Nav";
import { FooterNav } from "@/components/layout/FooterNav";
import { Footer } from "@/components/layout/Footer";
import { leadership, site, team } from "@/content/site";

const description = `Meet the founders of ${site.name}: ${team.map((m) => `${m.name}, ${m.role}`).join(" and ")}.`;

export const metadata: Metadata = {
  title: `Founders — ${site.name}`,
  description,
  alternates: { canonical: "/company/founders" },
  openGraph: { type: "website", url: `${site.url}/company/founders`, siteName: site.name, title: `Founders — ${site.name}`, description },
};

function People({ people }: { people: typeof team }) {
  return (
    <ul className="bios">
      {people.map((m) => (
        <li key={m.name || m.role}>
          <div className="ph">
            {m.image && <Image src={m.image} alt={m.name ? `Portrait of ${m.name}` : m.role} width={960} height={1200} sizes="(max-width: 600px) 100vw, 320px" />}
          </div>
          <div className="bio">
            <p className="soft">{m.role}</p>
            {m.name && <h3>{m.name}</h3>}
            {m.href && <a className="soft" href={m.href} target="_blank" rel="noopener">{m.hrefLabel ?? "Profile"} ↗</a>}
            {m.bio && <p>{m.bio}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function FoundersPage() {
  return (
    <>
      <header className="hero"><Nav /></header>
      <main className="band">
        <div className="wrap">
          <p className="mono soft">Company</p>
          <h1 className="ptitle">Founders</h1>
          <People people={team} />
          {leadership.map((g) => (
            <section key={g.title} className="group" aria-labelledby={`g-${g.title.replace(/\W+/g, "-").toLowerCase()}`}>
              <h2 id={`g-${g.title.replace(/\W+/g, "-").toLowerCase()}`}>{g.title}</h2>
              <People people={g.people} />
            </section>
          ))}
        </div>
      </main>
      <FooterNav />
      <Footer />
    </>
  );
}
