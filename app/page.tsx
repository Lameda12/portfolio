import type { ReactNode } from "react";
import { CommandBlock } from "@/components/watermelon/command-block";
import { Sparkline } from "@/components/Sparkline";
import { TimeAgo } from "@/components/TimeAgo";
import { getHomeData, type FeedItem, type Ship } from "@/lib/feed";
import { getAllWriting } from "@/lib/substack";
import {
  benchmark,
  chapters,
  commands,
  headlines,
  languages,
  linkedinPosts,
  links,
  openSource,
  products,
  proof,
  recognition,
  site,
  tldr,
  type Project,
} from "@/lib/site";

// ISR: rebuild the page from GitHub + Hugging Face every 6 hours.
export const revalidate = 21600;

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const n = (x: number) => x.toLocaleString("en-US");
const plural = (x: number, one: string, many = `${one}s`) => `${n(x)} ${x === 1 ? one : many}`;

function Section({ id, title, aside, children }: { id: string; title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="sec" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>
        {title}
        {aside && <span className="sec-aside">{aside}</span>}
      </h2>
      {children}
    </section>
  );
}

function Meta({ item, now }: { item: FeedItem; now: number }) {
  const parts: ReactNode[] = [];
  if (item.commits7d) parts.push(`${plural(item.commits7d, "commit")} this week`);
  else if (item.commits) parts.push(plural(item.commits, "commit"));
  if (item.stars) parts.push(`${n(item.stars)}★`);
  if (item.downloads) parts.push(plural(item.downloads, "download"));
  if (item.likes) parts.push(plural(item.likes, "like"));
  if (item.kind === "post") parts.push("post");
  if (item.kind === "model" || item.kind === "dataset" || item.kind === "space") parts.push(item.kind);
  parts.push(<TimeAgo key="t" iso={item.date} at={now} />);
  return (
    <p className="meta">
      {parts.map((p, i) => (
        <span key={i}>
          {i > 0 && " · "}
          {p}
        </span>
      ))}
    </p>
  );
}

function monthKey(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).toLowerCase();
}

function ProjectRow({ p, stars }: { p: Project; stars?: number }) {
  return (
    <li>
      <a href={p.href} {...ext}>
        {p.name} <span aria-hidden>↗</span>
      </a>
      <span className="muted"> {p.line}</span>
      {!!stars && <span className="stars mono"> {n(stars)}★</span>}
    </li>
  );
}

export default async function Home() {
  const [data, writing] = await Promise.all([getHomeData(), getAllWriting()]);
  const now = Date.parse(data.generatedAt);
  const { stats, feed } = data;
  const top = feed.slice(0, 15);

  const day = stats.firstCommit ? Math.floor((now - Date.parse(stats.firstCommit)) / 864e5) + 1 : null;
  const hfModels = data.hf.filter((r) => r.kind === "model" && now - Date.parse(r.createdAt) < 91 * 864e5).length;

  const shipsByMonth = data.ships.reduce<Map<string, Ship[]>>((m, s) => {
    const k = monthKey(s.date);
    m.set(k, [...(m.get(k) ?? []), s]);
    return m;
  }, new Map());

  const allWriting = [
    ...linkedinPosts.map((p) => ({ ...p, where: "linkedin" })),
    ...writing.filter((w) => !w.draft).map((w) => ({ date: w.date, title: w.title, href: w.href, where: w.source === "substack" ? "substack" : "" })),
  ].sort((a, b) => b.date.localeCompare(a.date));
  const byYear = allWriting.reduce<Map<string, typeof allWriting>>((m, w) => {
    const y = w.date.slice(0, 4);
    m.set(y, [...(m.get(y) ?? []), w]);
    return m;
  }, new Map());

  const hfOrder = { model: 0, dataset: 1, space: 2 } as const;
  const hfList = [...data.hf].sort((a, b) => hfOrder[a.kind] - hfOrder[b.kind] || (b.downloads ?? 0) - (a.downloads ?? 0));

  return (
    <>
      <header className="hero">
        <h1>hey, i am alamedin.</h1>
        <p className="now">
          i&apos;m building{" "}
          <a href="https://boringx.vercel.app" {...ext}>
            boringx
          </a>{" "}
          and fine-tuning small open models for kazakh.
        </p>

        {stats.commits !== null && (
          <p className="claim">
            {n(stats.commits)} public commits and {plural(hfModels, "open model")} in the last 13 weeks.
            <sup>
              <a href="#fn-1" id="ref-1">
                [1]
              </a>
            </sup>
          </p>
        )}

        <p className="tldr-h">tldr:</p>
        <ul className="tldr">
          {tldr.map((t) => (
            <li key={t.text}>
              {t.href ? (
                <a href={t.href} {...ext}>
                  {t.text}
                </a>
              ) : (
                t.text
              )}
            </li>
          ))}
        </ul>
        <p className="personal">
          born in astana, studying in halifax. before code i ran a youtube channel with two videos over a million
          views.
        </p>

        <CommandBlock commands={commands} />

        <p className="cta">
          <a className="btn" href={`mailto:${site.email}?subject=${encodeURIComponent("Summer 2027")}`}>
            email me →
          </a>
          <span className="muted mono"> {site.email}</span>
        </p>
      </header>

      <div className="stats mono" aria-label="Live stats">
        <p>
          last 13 weeks:{" "}
          <b>{stats.commits === null ? "—" : n(stats.commits)}</b> public commits ·{" "}
          <b>{stats.reposPushed === null ? "—" : n(stats.reposPushed)}</b> repos pushed ·{" "}
          <b>{stats.hfDownloads === null ? "—" : n(stats.hfDownloads)}</b> downloads on hugging face
          <Sparkline values={data.weekly} />
        </p>
        {day && (
          <p className="edition">
            day {n(day)} since my first public commit
          </p>
        )}
      </div>

      <Section
        id="ships"
        title="everything i ship, ranked"
        aside={`in the last 13 weeks: ${plural(data.ships.length, "thing")} shipped`}
      >
        {top.length === 0 ? (
          <p className="muted">the live feed is unavailable right now. it refreshes every 6 hours.</p>
        ) : (
          <ol className="feed">
            {top.map((item, i) => (
              <li key={item.id} className={i === 0 ? "lead" : undefined}>
                <span className="rank mono">{i + 1}.</span>
                <div>
                  <p className="title">
                    <a href={item.href} {...ext}>
                      {item.title}
                    </a>{" "}
                    <span className="domain">({item.domain})</span>
                  </p>
                  {i === 0 && item.line && <p className="line">{item.line}</p>}
                  <Meta item={item} now={now} />
                </div>
              </li>
            ))}
          </ol>
        )}
        <p className="rank-note muted">
          ranked like hacker news: activity (commits this week, stars, downloads) divided by age.
        </p>

        {data.ships.length > 0 && (
          <details className="archive">
            <summary>the log, by month</summary>
            {[...shipsByMonth.entries()].map(([month, list]) => (
              <div key={month}>
                <h3>{month}</h3>
                <ul>
                  {list.map((s) => (
                    <li key={s.href + s.date}>
                      <span className="mono muted">{s.date.slice(5, 10)}</span>
                      <span>
                        <a href={s.href} {...ext}>
                          {s.title}
                        </a>{" "}
                        <span className="domain">({s.domain})</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </details>
        )}
      </Section>

      <ul className="proof" aria-label="Proof">
        {proof.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>

      <Section id="results" title={benchmark.title}>
        <div className="chart" role="img" aria-label={benchmark.rows.map((r) => `${r.model} about ${r.value}%`).join(", ")}>
          {benchmark.rows.map((r) => (
            <div key={r.model} className={r.mine ? "bar mine" : "bar"}>
              <span className="bar-label">{r.model}</span>
              <span className="bar-track">
                <span className="bar-fill" style={{ width: `${r.value}%` }} />
              </span>
              <span className="bar-value mono">~{r.value}%</span>
            </div>
          ))}
        </div>
        <p className="method">
          <b>method:</b> {benchmark.method}
        </p>
        <p className="method">
          <b>caveat:</b> {benchmark.caveat}{" "}
          <a href={benchmark.post} {...ext}>
            write-up ↗
          </a>
        </p>
      </Section>

      <Section id="models" title="models & datasets" aside="hugging face, live">
        {hfList.length === 0 ? (
          <p className="muted">
            hugging face is unreachable right now. see{" "}
            <a href={links.huggingface} {...ext}>
              hf.co/RedBullet12
            </a>
            .
          </p>
        ) : (
          <ul className="list">
            {hfList.map((r) => (
              <li key={r.id}>
                <a href={r.url} {...ext}>
                  {r.id.split("/")[1]} <span aria-hidden>↗</span>
                </a>
                <span className="muted"> {headlines[r.id]?.line ?? headlines[r.id]?.title ?? r.kind}</span>
                <span className="stars mono">
                  {" "}
                  {r.downloads !== null ? `${n(r.downloads)} ↓` : r.likes ? `${n(r.likes)} ♥` : r.kind}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section id="projects" title="projects">
        <h3 className="sub">products</h3>
        <ul className="list">
          {products.map((p) => (
            <ProjectRow key={p.name} p={p} stars={p.repo ? data.stars[p.repo] : undefined} />
          ))}
        </ul>
        <h3 className="sub">open source</h3>
        <ul className="list">
          {openSource.map((p) => (
            <ProjectRow key={p.name} p={p} stars={p.repo ? data.stars[p.repo] : undefined} />
          ))}
        </ul>
      </Section>

      <Section id="work" title="work">
        <ol className="chapters">
          {chapters.map((c, i) => (
            <li key={c.org + c.when}>
              <span className="ch mono">{String(chapters.length - i).padStart(2, "0")}</span>
              <div>
                <p>
                  <b>{c.role}</b>,{" "}
                  {c.href ? (
                    <a href={c.href} {...ext}>
                      {c.org}
                    </a>
                  ) : (
                    c.org
                  )}{" "}
                  <span className="mono muted when">{c.when}</span>
                </p>
                <p className="muted did">{c.did}</p>
              </div>
            </li>
          ))}
        </ol>
        <h3 className="sub">recognition</h3>
        <ul className="list">
          {recognition.map((r) => (
            <li key={r.what}>
              <span className="mono muted when">{r.when}</span> {r.what}
            </li>
          ))}
        </ul>
        <p className="muted about">
          applied cs, dalhousie university, 2024–2028 · exchange, city university of hong kong, winter 2027 · {languages}.
        </p>
        <a className="open" href={`mailto:${site.email}?subject=${encodeURIComponent("Summer 2027 internship")}`}>
          <b>open to summer 2027 internships</b>
          <span>software engineering and applied ml → email</span>
        </a>
      </Section>

      <Section id="writing" title="writing">
        {[...byYear.entries()].map(([year, list]) => (
          <div key={year} className="year">
            <h3 className="mono">{year}</h3>
            <ul>
              {list.map((w) => (
                <li key={w.href}>
                  <span className="mono muted">{w.date.slice(5)}</span>
                  <span>
                    <a href={w.href} {...(w.href.startsWith("http") ? ext : {})}>
                      {w.title}
                    </a>
                    {w.where && <span className="domain"> ({w.where})</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <p className="fn muted" id="fn-1">
        <a href="#ref-1">[1]</a> github commit search for author Lameda12 over the last 13 weeks (public repos,
        default branches) and the hugging face hub api for RedBullet12. both refresh every 6 hours.
      </p>
    </>
  );
}
