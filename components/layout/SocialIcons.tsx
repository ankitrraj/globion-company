import { socials } from "@/content/site";

const paths: Record<string, React.ReactNode> = {
  LinkedIn: (<><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 10v7M8 7v.01M12 17v-7M12 13.5a2.5 2.5 0 0 1 5 0V17" /></>),
  Discord: (<><path d="M8.5 7.5a12 12 0 0 1 7 0M7.5 16.5a13 13 0 0 0 9 0" /><path d="M15.5 17l1 2c2-.6 3.8-1.6 5-3 .3-3.8-.6-7.4-3-10.5a13 13 0 0 0-4-1.2l-.6 1.3M8.5 17l-1 2c-2-.6-3.8-1.6-5-3-.3-3.8.6-7.4 3-10.5a13 13 0 0 1 4-1.2l.6 1.3" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /></>),
  GitHub: (<><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></>),
  Instagram: (<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5v.01" /></>),
  X: (<><path d="M4 4l11.7 16H20L8.3 4z" /><path d="M4 20l6.8-7.2M20 4l-6.6 7" /></>),
  YouTube: (<><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9l5 3-5 3z" /></>),
};

/** Only profiles with an href in content/site.ts are shown. */
export function SocialIcons() {
  const live = socials.filter((s) => s.href);
  if (!live.length) return null;
  return (
    <div className="soc">
      {live.map((s) => (
        <a key={s.name} href={s.href} target="_blank" rel="noopener me" aria-label={`Globion on ${s.name}`}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {paths[s.name]}
          </svg>
        </a>
      ))}
    </div>
  );
}
