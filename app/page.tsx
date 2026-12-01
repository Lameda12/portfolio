import type { ReactNode } from "react";
import { CopyRow } from "@/components/home/copy-row";
import { ProjectList, type Group } from "@/components/home/project-list";
import { RunModel } from "@/components/home/run-model";
import { getHomeData } from "@/lib/data";
import { getAllWriting } from "@/lib/substack";
import { facts, hfLines, linkedin, linkedinPosts, links, model, openSource, products, site, work } from "@/lib/site";

// ISR: GitHub + Hugging Face numbers refresh every 6 hours.
export const revalidate = 21600;

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const n = (x: number) => x.toLocaleString("en-US");

function Section({ id, label, aside, children }: { id: string; label: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="sec" id={id} aria-labelledby={`${id}-h`}>
      <div className="label">
        <h2 id={`${id}-h`}>{label}</h2>
        {aside}
      </div>
      <div className="body">{children}</div>
    </section>
  );
}

export default async function Home() {
  const [data, writing] = await Promise.all([getHomeData(), getAllWriting()]);
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Halifax", dateStyle: "medium" }).format(
    new Date(data.generatedAt),
  );

  const star = (repo?: string) => (repo && data.stars[repo] ? `${n(data.stars[repo])}★` : undefined);
  const order = { model: 0, dataset: 1, space: 2 } as const;
  const groups: Group[] = [
    { label: "Products", rows: products.map((p) => ({ name: p.name, line: p.line, href: p.href, stat: star(p.repo) })) },
    { label: "Open source", rows: openSource.map((p) => ({ name: p.name, line: p.line, href: p.href, stat: star(p.repo) })) },
    {
      label: "Models",
      rows: [...data.hf]
        .sort((a, b) => order[a.kind] - order[b.kind] || (b.downloads ?? 0) - (a.downloads ?? 0))
        .map((r) => ({
          name: r.id.split("/")[1],
          line: hfLines[r.id]?.line ?? r.kind,
          href: r.url,
          stat:
            r.downloads !== null
              ? `${n(r.downloads)} downloads`
              : r.likes
                ? `${n(r.likes)} like${r.likes === 1 ? "" : "s"}`
                : undefined,
          note: hfLines[r.id]?.proof,
        })),
    },
  ];

  const posts = [
    ...linkedinPosts.map((p) => ({ ...p, where: "LinkedIn" })),
    ...writing
      .filter((w) => !w.draft)
      .map((w) => ({ date: w.date, title: w.title, href: w.href, where: w.source === "substack" ? "Substack" : "Blog" })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  const weeks = data.weeks;
  const short = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

  return (
    <>
      <section className="sec profile" aria-labelledby="profile-h">
        <div className="label">
          <p>Halifax, NS</p>
          <p className="pencil tnum">{today}</p>
        </div>
        <div className="body">
          <h1 id="profile-h">Building BoringX and fine-tuning small open models for Kazakh.</h1>
          <p className="lede">
            I&apos;m Alamedin Sabit, a CS student at Dalhousie with an exchange at CityU Hong Kong in Winter 2027. Open
            to software engineering and applied ML internships for Summer 2027.
          </p>
          <div className="act">
            <RunModel command={model.command} page={model.page} />
            <a className="text-link" href={`mailto:${site.email}?subject=${encodeURIComponent("Summer 2027")}`}>
              or email me
            </a>
          </div>

          <ul className="rows work">
            {work.map((w) => (
              <li key={w.org}>
                <span className="when tnum">{w.when}</span>
                <span>
                  {w.href ? (
                    <a className="text-link plain" href={w.href} {...ext}>
                      {w.org}
                    </a>
                  ) : (
                    w.org
                  )}
                  <span>, {w.role}</span>
                </span>
              </li>
            ))}
          </ul>
          <a className="text-link small" href={linkedin} {...ext}>
            Full history → LinkedIn
          </a>
        </div>
      </section>

      <Section id="record" label="Record">
        <ul className="rows">
          {facts.map((f) => (
            <li key={f} className="single">
              {f}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="week"
        label="Commits / week"
        aside={
          <p className="pencil small">
            <span className="live" aria-hidden /> live from GitHub
          </p>
        }
      >
        {weeks ? (
          <ol className="board" aria-label={`Public commits per week, oldest first: ${weeks.map((w) => w.commits).join(", ")}`}>
            {weeks.map((w, i) => (
              <li key={w.start} className={i === weeks.length - 1 ? "now" : undefined}>
                <span className="fig tnum">{w.commits}</span>
                <span className="pencil small tnum">{i === weeks.length - 1 ? "this week" : short(w.start)}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="pencil">Commit counts are unavailable right now.</p>
        )}
      </Section>

      <Section id="projects" label="Projects">
        <ProjectList groups={groups} />
      </Section>

      <Section id="writing" label="Writing">
        <ul className="rows posts">
          {posts.map((p) => (
            <li key={p.href}>
              <time className="when tnum" dateTime={p.date}>
                {new Date(`${p.date}T12:00:00Z`).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
              <a className="text-link plain" href={p.href} {...(p.href.startsWith("http") ? ext : {})}>
                {p.title}
              </a>
              <span className="pencil small where">{p.where}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="links" label="Links">
        <div className="link-rows">
          {links.map((l) => (
            <a key={l.label} className="link-row" href={l.href} {...ext}>
              <span className="link-name">{l.label}</span>
              <span className="link-handle">{l.handle}</span>
              <span className="link-arrow" aria-hidden>
                ↗
              </span>
            </a>
          ))}
          <CopyRow value={site.email} label="Email" />
        </div>
      </Section>
    </>
  );
}
