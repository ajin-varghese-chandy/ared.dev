import type { CSSProperties } from "react";
import {
  site,
  labels,
  navigation,
  sections,
  type FeaturedCard,
  type Highlight,
  type ProfileSection,
  type Project,
  type Section,
  type StackGroup,
} from "@/lib/content";
import { DigitBackground } from "./components/digit-background";
import { Sidebar } from "./components/tree-nav";

function ProfileHighlights({ highlights }: { highlights: Highlight[] }) {
  return (
    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 sm:mt-8">
      {highlights.map((highlight, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="h-5 w-px bg-border-strong" />
          <p className="text-[15px] text-text">
            {highlight.text === "2,000+ ACTIVE USERS" ? (
              <span className="active-users-fire">{highlight.text}</span>
            ) : (
              highlight.text
            )}
            {highlight.link && (
              <>
                {" "}
                <a
                  href={highlight.link.href}
                  className={highlight.text === "4.2/5" ? "rating-toast-link" : "underline underline-offset-4 decoration-border-strong hover:decoration-text-soft transition-colors"}
                  title={highlight.text === "4.2/5" ? "Rated 4.2 out of 5 on the Chrome Web Store. View the Real-Time Internet Speed Monitor extension." : undefined}
                  aria-label={highlight.text === "4.2/5" ? "4.2 out of 5 stars on the Chrome Web Store. Open extension listing." : undefined}
                  target={highlight.text === "4.2/5" ? "_blank" : undefined}
                  rel={highlight.text === "4.2/5" ? "noreferrer" : undefined}
                >
                  {highlight.text === "4.2/5" ? (
                    <span className="rating-stars" aria-hidden="true">{highlight.link.text}</span>
                  ) : (
                    highlight.link.text
                  )}
                </a>
              </>
            )}
          </p>
        </div>
      ))}
    </div>
  );
}

function FeaturedCardView({ card }: { card: FeaturedCard }) {
  return (
    <div className="shelf-3d border border-border bg-surface p-6 sm:p-7">
      <h3 className="text-lg font-bold text-text">{card.title}</h3>
      <p className="mt-4 text-[15px] leading-relaxed text-text-soft">
        {card.description}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <a
          href={card.cta.href}
          target="_blank"
          rel="noreferrer"
          className="border border-dashed border-border-dashed px-5 py-2.5 text-sm text-text transition-colors duration-200 hover:border-text-soft hover:text-text-soft"
        >
          {card.cta.label}
        </a>
        {card.secondary && (
          <a
            href={card.secondary.href}
            className="text-sm text-text-muted transition-colors duration-200 hover:text-text-soft"
          >
            {card.secondary.label} ↗
          </a>
        )}
      </div>
    </div>
  );
}

function Projects({ items }: { items: Project[] }) {
  const palettes = [
    { card: "bg-[#08a85e]", ink: "text-[#101512]", muted: "text-[#163b2b]", border: "border-[#087d49]", tag: "border-[#087d49]/60", edge: "#056b3c" },
    { card: "bg-[#f7f2d8]", ink: "text-[#211f1f]", muted: "text-[#393431]", border: "border-[#d8d0b4]", tag: "border-[#c8bea0]", edge: "#b8ad8c" },
    { card: "bg-[#f184a2]", ink: "text-[#24151b]", muted: "text-[#4a2633]", border: "border-[#d96787]", tag: "border-[#d96787]", edge: "#b74d6b" },
    { card: "bg-[#8063a9]", ink: "text-[#17121e]", muted: "text-[#2b2038]", border: "border-[#684b91]", tag: "border-[#684b91]", edge: "#53406e" },
    { card: "bg-[#13b4d8]", ink: "text-[#102027]", muted: "text-[#173640]", border: "border-[#078eae]", tag: "border-[#078eae]", edge: "#0a7b95" },
    { card: "bg-[#ed1740]", ink: "text-[#250d14]", muted: "text-[#481522]", border: "border-[#c90e32]", tag: "border-[#c90e32]", edge: "#a50d2c" },
    { card: "bg-[#ffb91f]", ink: "text-[#241b0b]", muted: "text-[#493512]", border: "border-[#db9910]", tag: "border-[#db9910]", edge: "#b9810b" },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((project, index) => {
        const palette = palettes[index % palettes.length];
        const mark = project.title
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((word) => word[0])
          .join("")
          .toUpperCase();

        return (
          <article
            key={project.title}
            className={`shelf-3d group flex h-full min-w-0 flex-col rounded-[15px] border-2 ${palette.border} ${palette.card} p-3.5 sm:p-4`}
            style={{ "--shelf-edge": palette.edge, "--shelf-radius": "15px" } as CSSProperties}
          >
            <div className="flex min-h-[150px] items-center justify-center rounded-[9px] bg-[#211f20] px-5 py-8 sm:min-h-[170px]">
              <span
                aria-hidden="true"
                className="select-none text-6xl font-black tracking-[-0.08em] text-[#f7f2e8] drop-shadow-[4px_4px_0_rgba(0,0,0,0.45)] sm:text-7xl"
              >
                {mark}
              </span>
            </div>

            <div className="flex flex-1 flex-col px-0.5 pb-1 pt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className={`text-xl font-black uppercase leading-tight tracking-tight ${palette.ink}`}>
                  {project.title}
                </h3>
                <span className={`text-xs font-bold ${palette.muted}`}>{project.year}</span>
              </div>

              <p className={`mt-1.5 text-xs font-bold uppercase tracking-wider ${palette.muted}`}>
                {project.kind}
              </p>

              <p className={`mt-3 text-sm leading-relaxed ${palette.ink}`}>
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-sm border px-2 py-0.5 text-[10px] font-semibold ${palette.tag} ${palette.ink}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {(project.href || project.github) && (
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                  {project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="border border-[#211f20] bg-[#211f20] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-black"
                    >
                      {labels.visit} ↗
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className={`text-xs font-bold underline underline-offset-4 ${palette.ink}`}
                    >
                      {labels.github} ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function StackGroups({ groups }: { groups: StackGroup[] }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {groups.map((group) => (
        <div key={group.category} className="shelf-3d border border-border bg-surface p-5 sm:p-6">
          <h3 className="text-xs uppercase tracking-wider text-text-muted">
            {group.category}
          </h3>
          <ul className="mt-3 space-y-2.5">
            {group.items.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="h-px w-3 bg-border-strong" />
                <span className="text-[15px] text-text">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function ToolList({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {items.map((item) => (
        <li
          key={item}
          className="shelf-3d shelf-3d-sm flex items-center gap-2.5 border border-border bg-surface px-3 py-3 sm:gap-3 sm:px-4"
        >
          <span className="h-1.5 w-1.5 shrink-0 bg-border-strong" />
          <span className="min-w-0 text-sm text-text sm:text-[15px]">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ProjectHighlights() {
  const section = sections.find((item) => item.kind === "projects");
  if (!section || section.kind !== "projects") return null;
  const features: Record<string, [string, string, string]> = {
    DOCKET: ["Online payments", "#22c55e", "#bbf7d0"],
    StayInKochi: ["Hostel management", "#0ea5e9", "#bae6fd"],
    "Real-Time Internet Speed Monitor": ["Live speed monitoring", "#f97316", "#fef08a"],
    insideFrames: ["AI video search", "#a855f7", "#e9d5ff"],
  };
  return (
    <aside aria-label="Project highlights" className="project-highlight-card min-w-0 self-start border border-border-strong bg-surface p-4">
      <style>{`
        .feature-flame { position:relative; display:inline-block; width:24px; height:32px; flex:none; isolation:isolate; }
        .feature-flame i { position:absolute; bottom:3px; left:4px; width:16px; height:23px; border-radius:75% 20% 65% 45%; transform-origin:50% 95%; background:radial-gradient(ellipse at 50% 85%, #fff 0%, var(--flame-light) 22%, var(--flame) 58%, transparent 80%); filter:drop-shadow(0 0 5px var(--flame)); animation:feature-burn .7s ease-in-out infinite alternate; }
        .feature-flame i:nth-child(2) { left:1px; width:13px; height:19px; animation-delay:-.23s; animation-duration:.53s; }
        .feature-flame i:nth-child(3) { left:10px; width:11px; height:26px; animation-delay:-.4s; animation-duration:.85s; }
        .feature-flame b { position:absolute; bottom:8px; left:11px; width:2px; height:2px; border-radius:50%; background:var(--flame-light); box-shadow:0 0 4px var(--flame); animation:feature-ember 1.3s linear infinite; }
        .feature-flame b:last-child { left:6px; animation-delay:-.65s; }

        .project-highlight-card { position:relative; isolation:isolate; transition:box-shadow .35s,border-color .35s; }
        .project-highlight-card:has(.project-fire-row:is(:hover,:focus-within)) { border-color:var(--active-fire); box-shadow:0 0 30px -8px var(--active-fire),inset 0 0 26px -16px var(--active-fire); }
        .project-highlight-card:has(.project-fire-row:nth-child(1):is(:hover,:focus-within)) { --active-fire:#22c55e; }
        .project-highlight-card:has(.project-fire-row:nth-child(2):is(:hover,:focus-within)) { --active-fire:#0ea5e9; }
        .project-highlight-card:has(.project-fire-row:nth-child(3):is(:hover,:focus-within)) { --active-fire:#f97316; }
        .project-highlight-card:has(.project-fire-row:nth-child(4):is(:hover,:focus-within)) { --active-fire:#a855f7; }
        .project-fire-row { position:relative; isolation:isolate; overflow:hidden; }
        .project-fire-row a { position:relative; z-index:2; }
        .project-fire-row::before { content:""; position:absolute; inset:0; pointer-events:none; background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--flame) 17%,transparent),transparent); transform:scaleX(0); transform-origin:left; transition:transform .65s cubic-bezier(.2,.7,.2,1),opacity .4s; opacity:0; }
        .project-fire-row:is(:hover,:focus-within)::before { transform:scaleX(1); opacity:1; }
        .feature-flame { transition:transform .35s,filter .35s; }
        .feature-flame i { transition:width .35s,height .35s,left .35s; }
        .project-fire-row:is(:hover,:focus-within) .feature-flame { transform:scale(1.22); filter:drop-shadow(0 0 9px var(--flame)); }
        .project-fire-row:is(:hover,:focus-within) .feature-flame i { width:20px;height:31px; }
        .project-fire-row:is(:hover,:focus-within) .feature-flame i:nth-child(2) { left:-4px;width:17px;height:24px; }
        .project-fire-row:is(:hover,:focus-within) .feature-flame i:nth-child(3) { left:12px;width:16px;height:32px; }
        .fire-spread { position:absolute; inset:0; pointer-events:none; overflow:hidden; z-index:1; }
        .fire-spread em { position:absolute; bottom:-13px; left:calc(var(--n) * 9%); width:38px;height:40px; border-radius:75% 24% 65% 38%; background:radial-gradient(ellipse at 50% 88%,var(--flame-light),var(--flame) 38%,transparent 73%); filter:blur(2px) drop-shadow(0 0 5px var(--flame)); transform-origin:50% 100%; opacity:0; }
        .project-fire-row:is(:hover,:focus-within) .fire-spread em { animation:spread-burn .8s calc(var(--n) * .045s) ease-in-out infinite alternate both; }
        .fire-spread::after { content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent,color-mix(in srgb,var(--flame) 24%,transparent),transparent);filter:blur(7px);transform:translateX(-110%);opacity:0; }
        .project-fire-row:is(:hover,:focus-within) .fire-spread::after { animation:heat-trail 1.5s ease-out infinite; }
        @keyframes spread-burn { from { opacity:.12;transform:rotate(-17deg) scale(.65,.65); } to { opacity:.75;transform:rotate(15deg) scale(1.15,1.15); } }
        @keyframes heat-trail { 0% {transform:translateX(-110%);opacity:0;} 25% {opacity:1;} 100% {transform:translateX(110%);opacity:0;} }
        @media(prefers-reduced-motion:reduce) { .project-highlight-card,.project-fire-row::before,.feature-flame,.feature-flame i { transition:none; } .project-fire-row .fire-spread { display:none; } }
        @keyframes feature-burn { 0% { transform:rotate(-16deg) scale(.85,1); } 35% { transform:rotate(12deg) scale(1.05,.8); } 70% { transform:rotate(-8deg) scale(.8,1.2); } 100% { transform:rotate(17deg) scale(1, .94); } }
        @keyframes feature-ember { 0% { transform:translate(0,0); opacity:0; } 20% { opacity:1; } 100% { transform:translate(5px,-28px) scale(.2); opacity:0; } }
        @media(prefers-reduced-motion:reduce) { .feature-flame i,.feature-flame b { animation:none; } .feature-flame b { display:none; } }
      `}</style>
      <h2 className="border-b border-border pb-3 text-xs font-bold uppercase tracking-wider text-text">Project highlights</h2>
      <ul className="divide-y divide-border">
        {section.items.map((project) => {
          const [feature, color, light] = features[project.title] || [project.kind, "#f97316", "#fef08a"];
          return (
            <li key={project.title} className="project-fire-row py-2 last:pb-0" style={{ "--flame": color, "--flame-light": light } as CSSProperties}>
              <span className="fire-spread" aria-hidden="true">{Array.from({ length: 11 }, (_, n) => <em key={n} style={{ "--n": n } as CSSProperties} />)}</span>
              <a href={project.href || project.github || "#projects"} className="group flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                <span className="feature-flame" aria-hidden="true" style={{ "--flame": color, "--flame-light": light } as CSSProperties}><i /><i /><i /><b /><b /></span>
                <span className="min-w-0">
                  <span className="block text-xs text-text-soft group-hover:underline">{project.title === "Real-Time Internet Speed Monitor" ? "Speed Monitor" : project.title}</span>
                  <span className="block text-sm font-bold" style={{ color }}>{feature}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

function ProfileView({ section }: { section: ProfileSection }) {
  return (
    <>
      {/* Hero */}
      <div className="hero-panel relative isolate overflow-hidden border border-border-strong">
        <div className="hero-grid" aria-hidden="true" />
        <div className="relative z-10 grid items-center gap-6 px-5 py-8 sm:px-9 sm:py-12 lg:px-8 lg:py-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,250px)]">
          <div className="min-w-0">
          <p className="text-xs uppercase tracking-[0.25em] text-text-muted">
            <span className="text-text-soft">~/</span>profile
            <span className="hero-cursor" aria-hidden="true" />
          </p>
          <h1 className="mt-5 font-bold tracking-tight text-text sm:mt-7">
            <span className="block text-xs font-normal uppercase tracking-[0.16em] text-text-muted sm:text-sm">
              Hi, I&apos;m
            </span>
            <span className="mt-3 block text-[clamp(2rem,5.5vw,4.5rem)] xl:text-[clamp(2rem,3.4vw,3.5rem)] leading-[1.08]">
              <span className="hero-name">
                {section.headline.split(" ").map((word, i, words) => (
                  <span key={`${word}-${i}`} className="inline-block mr-[0.25em] last:mr-0">
                    {word}
                    {i === words.length - 1 && (
                      <span className="hero-name-caret" aria-hidden="true" />
                    )}
                  </span>
                ))}
              </span>
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-soft sm:mt-4 sm:text-lg">{section.role}</p>

          <ProfileHighlights highlights={section.highlights} />
          </div>
          <ProjectHighlights />
        </div>
      </div>

      {/* Featured card */}
      {section.featuredCard && (
        <div className="mt-5 max-w-2xl sm:mt-6">
          <FeaturedCardView card={section.featuredCard} />
        </div>
      )}

      {/* Divider */}
      <div className="my-7 h-px bg-border sm:my-9" />

      {/* Bio */}
      <p className="max-w-2xl text-[15px] leading-[1.7] text-text-soft">
        {section.bio}
      </p>
    </>
  );
}

function SectionContent({ section }: { section: Section }) {
  switch (section.kind) {
    case "profile":
      return <ProfileView section={section} />;
    case "projects":
      return <Projects items={section.items} />;
    case "stack":
      return <StackGroups groups={section.groups} />;
    case "tools":
      return <ToolList items={section.items} />;
    case "contact":
      return (
        <div className="shelf-3d border border-border bg-surface p-5 sm:p-6">
          <a
            href={`mailto:${section.email}`}
            className="break-words text-[15px] text-text-soft underline underline-offset-4 decoration-border-strong hover:decoration-text-soft transition-colors"
          >
            {section.email}
          </a>
          {section.note && (
            <p className="mt-3 text-sm text-text-muted">{section.note}</p>
          )}
        </div>
      );
  }
}

const sectionClassName =
  "scroll-mt-20 p-5 sm:p-10 md:scroll-mt-0 md:p-12";

function SectionView({
  section,
  isFirst,
}: {
  section: Section;
  isFirst: boolean;
}) {
  return (
    <section
      id={section.id}
      className={
        isFirst ? sectionClassName : `border-t border-border ${sectionClassName}`
      }
    >
      {section.kind !== "profile" && (
        <h2 className="text-lg font-bold text-text">{section.title}</h2>
      )}
      <div className={section.kind === "profile" ? "" : "mt-6"}>
        <SectionContent section={section} />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-dvh md:h-dvh md:overflow-hidden">
      <DigitBackground />

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[1360px] flex-col border-x border-border bg-bg sm:my-8 sm:min-h-[calc(100dvh-4rem)] sm:rounded-2xl sm:border md:h-[calc(100dvh-4rem)] md:min-h-0 md:overflow-hidden">
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <Sidebar
            navItems={navigation}
            socials={site.socials}
            logoName={site.shortName}
            socialsLabel={labels.findMeOn}
          />

          {/* Main Content */}
          <main className="min-h-0 flex-1 bg-bg md:overflow-y-auto md:overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {sections.map((section, index) => (
              <SectionView
                key={section.id}
                section={section}
                isFirst={index === 0}
              />
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}
