import type { ReactNode } from "react";
import { CopyLink } from "@/components/watermelon/copy-link";
import { Tabs } from "@/components/watermelon/tabs";
import { getHomeData } from "@/lib/data";
import type { HfRepo } from "@/lib/hf";
import { getAllWriting } from "@/lib/substack";
import {
  facts,
  hfLines,
  linkedin,
  linkedinPosts,
  links,
  model,
  openSource,
  products,
  site,
  work,
  type Project,
} from "@/lib/site";

// ISR: GitHub + Hugging Face numbers refresh every 6 hours.
export const revalidate = 21600;

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const n = (x: number) => x.toLocaleString("en-US");
const PASTELS = ["#d8d3e6", "#e6cde0", "#cdd5f6", "#d5e5c6", "#f1d6bd", "#f3c6cf"];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="frame sec" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{title}</h2>
      {children}
    </section>
  );
}

function Cell({
  name,
  href,
  line,
  stat,
  wide,
  extra,
}: {
  name: string;
  href: string;
  line: string;
  stat?: string;
  wide?: boolean;
  extra?: ReactNode;
}) {
  return (
    <a className={wide ? "cell wide" : "cell"} href={href} {...ext}>
      <span className="cell-head">
        <b>{name}</b>
        <span className="mono cell-stat">
          {stat}
          <span aria-hidden> ↗</span>
        </span>
      </span>
      <span className="cell-line">{line}</span>
      {extra}
    </a>
  );
}

function ProjectGrid({ items, stars }: { items: Project[]; stars: Record<string, number> }) {
  return (
    <div className="grid">
      {items.map((p) => {
        const s = p.repo ? stars[p.repo] : 0;
        return <Cell key={p.name} name={p.name} href={p.href} line={p.line} wide={p.wide} stat={s ? `${n(s)}★` : undefined} />;
      })}
    </div>
  );
}

function ModelGrid({ repos, hfUrl }: { repos: HfRepo[]; hfUrl: string }) {
  const order = { model: 0, dataset: 1, space: 2 } as const;
  const sorted = [...repos].sort((a, b) => order[a.kind] - order[b.kind] || (b.downloads ?? 0) - (a.downloads ?? 0));
  if (sorted.length === 0)
    return (
      <p className="muted">
        Hugging Face is unreachable right now. See{" "}
        <a href={hfUrl} {...ext}>
          hf.co/RedBullet12
        </a>
        .
      </p>
    );
  return (
    <div className="grid">
      {sorted.map((r) => {
        const meta = hfLines[r.id];
        const stat =
          r.downloads !== null
            ? `${n(r.downloads)} downloads`
            : r.likes
              ? `${n(r.likes)} like${r.likes === 1 ? "" : "s"}`
              : r.kind;
        return (
          <Cell
            key={r.id}
            name={r.id.split("/")[1]}
            href={r.url}
            line={meta?.line ?? r.kind}
            stat={stat}
            wide={meta?.wide}
            extra={meta?.proof && <span className="cell-proof mono">{meta.proof}</span>}
          />
        );
      })}
    </div>
  );
}

export default async function Home() {
  const [data, writing] = await Promise.all([getHomeData(), getAllWriting()]);
  const weeks = data.weeks;
  const max = Math.max(1, ...(weeks ?? []).map((w) => w.commits));
  const short = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).toLowerCase();
  const hfUrl = links.find((l) => l.label === "hugging face")!.href;
  const ghUrl = links.find((l) => l.label === "github")!.href;

  const posts = [
    ...linkedinPosts.map((p) => ({ ...p, where: "LinkedIn" })),
    ...writing
      .filter((w) => !w.draft)
      .map((w) => ({ date: w.date, title: w.title, href: w.href, where: w.source === "substack" ? "Substack" : "Blog" })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <section className="frame hero" aria-labelledby="hero-h">
        <span className="tick tl" aria-hidden />
        <span className="tick tr" aria-hidden />
        <span className="tick bl" aria-hidden />
        <span className="tick br" aria-hidden />
        <div className="hero-copy">
          <h1 id="hero-h">hey, i&apos;m alamedin.</h1>
          <p className="sub">
            <b>Building BoringX and fine-tuning small open models for Kazakh.</b>{" "}
            <span>CS at Dalhousie, exchange at CityU Hong Kong in Winter 2027. Open to Summer 2027 internships.</span>
          </p>
          <div className="actions">
            <a className="btn btn-dark" href={`mailto:${site.email}?subject=${encodeURIComponent("Summer 2027")}`}>
              Email me
            </a>
            <a className="btn" href={ghUrl} {...ext}>
              GitHub
            </a>
          </div>
          <CopyLink className="mono-link" value={model.command} href={model.page} copied="ollama command copied ✓">
            or run my kazakh model →
          </CopyLink>

          <ul className="work" aria-label="Recent work">
            {work.map((w) => (
              <li key={w.org}>
                <span>
                  {w.href ? (
                    <a href={w.href} {...ext}>
                      {w.org}
                    </a>
                  ) : (
                    w.org
                  )}
                  <span className="muted">, {w.role}</span>
                </span>
                <span className="mono muted">{w.when}</span>
              </li>
            ))}
          </ul>
          <a className="mono-link small" href={linkedin} {...ext}>
            full history → linkedin
          </a>
        </div>

        <figure
          className="bars"
          aria-label={weeks ? `Public commits per week: ${weeks.map((w) => w.commits).join(", ")}` : "Commit chart unavailable"}
        >
          {weeks ? (
            <>
              <div className="bars-plot">
                {weeks.map((w, i) => (
                  <div key={w.start} className="bar-col">
                    <span className="mono bar-n">{w.commits}</span>
                    <span
                      className="bar"
                      style={{ height: `${Math.max(2, (w.commits / max) * 100)}%`, background: PASTELS[i] }}
                    />
                  </div>
                ))}
              </div>
              <div className="bars-x mono">
                {weeks.map((w) => (
                  <span key={w.start}>{short(w.start)}</span>
                ))}
              </div>
              <figcaption className="mono">public commits per week, live from github</figcaption>
            </>
          ) : (
            <figcaption className="mono">commit chart unavailable right now</figcaption>
          )}
        </figure>
      </section>

      <ul className="frame strip" aria-label="Highlights">
        {facts.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <Section id="projects" title="Projects">
        <Tabs id="proj" labels={["Products", "Open source", "Models"]}>
          <ProjectGrid items={products} stars={data.stars} />
          <ProjectGrid items={openSource} stars={data.stars} />
          <ModelGrid repos={data.hf} hfUrl={hfUrl} />
        </Tabs>
      </Section>

      <Section id="writing" title="Writing">
        <ul className="posts">
          {posts.map((p) => (
            <li key={p.href}>
              <time className="mono muted" dateTime={p.date}>
                {new Date(`${p.date}T12:00:00Z`).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
              <a href={p.href} {...(p.href.startsWith("http") ? ext : {})}>
                {p.title}
              </a>
              <span className="mono muted where">{p.where}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="links" title="Links">
        <div className="grid links">
          {links.map((l) => (
            <a key={l.label} className="cell" href={l.href} {...ext}>
              <span className="cell-head">
                <b>{l.label}</b>
                <span aria-hidden>↗</span>
              </span>
              <span className="mono muted">{l.handle}</span>
            </a>
          ))}
          <CopyLink className="cell" value={site.email} href={`mailto:${site.email}`} copied={<b>email copied ✓</b>}>
            <span className="cell-head">
              <b>email</b>
              <span aria-hidden>⧉</span>
            </span>
            <span className="mono muted">{site.email}</span>
          </CopyLink>
        </div>
      </Section>
    </>
  );
}
