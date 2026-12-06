import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { team } from "@/content/site";
import { heat } from "@/lib/palette";

/** Initials avatar as an SVG data URI, used until real photos are added in content/site.ts. */
function avatar(initial: string, bg: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${bg}"/><text x="50" y="50" dy=".35em" text-anchor="middle" font-family="Archivo, Arial, sans-serif" font-weight="800" font-size="40" fill="#0B0503">${initial}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function TeamRow() {
  const items = team.map((m, i) => ({
    id: i + 1,
    name: m.name,
    designation: m.role,
    image: m.image ?? avatar(m.name === "Teammate" ? "+" : m.name[0], heat[(i + 3) % 5]),
  }));
  return (
    <section className="team" aria-label="Team">
      <div className="wrap">
        <div className="flex flex-row items-center justify-center pr-4">
          <AnimatedTooltip items={items} />
        </div>
        <p>The people building Globion. Hover to meet them.</p>
      </div>
    </section>
  );
}
