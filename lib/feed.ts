import { cache } from "react";
import { getGitHub, WINDOW_DAYS, type GitHubData } from "@/lib/github";
import { getHf, type HfData, type HfKind } from "@/lib/hf";
import { headlines, manualShips, site } from "@/lib/site";

export type FeedItem = {
  id: string;
  title: string;
  href: string;
  domain: string; // shown in parentheses after the title, like HN
  line?: string;
  date: string; // last activity, ISO
  commits7d?: number;
  commits?: number; // in the 13-week window
  stars?: number;
  downloads?: number | null;
  likes?: number;
  kind: "github" | HfKind | "post";
  score: number;
};

export type Ship = { date: string; title: string; href: string; domain: string };

export type HomeData = {
  feed: FeedItem[];
  ships: Ship[]; // things that went public in the window, newest first
  weekly: number[]; // commits per week, oldest first, 13 buckets
  stats: {
    commits: number | null;
    reposPushed: number | null;
    hfDownloads: number | null;
    firstCommit: string | null;
  };
  stars: Record<string, number>; // repo name -> stars
  hf: HfData["repos"];
  generatedAt: string;
  updatedAt: string | null; // oldest successful fetch, so "updated N ago" never flatters
  sources: { github: boolean; hf: boolean };
};

const HOUR = 36e5;
const WEEK = 7 * 864e5;

const trim = (s: string, n = 90) => (s.length <= n ? s : `${s.slice(0, s.lastIndexOf(" ", n))}…`);

// HN-style rank: activity points over age with gravity. Points mix commits
// this week, commits this quarter, stars, and Hugging Face downloads/likes.
function rank(points: number, date: string, now: number) {
  const age = Math.max(0, (now - new Date(date).getTime()) / HOUR);
  return (points + 1) / Math.pow(age + 2, 1.2);
}

function githubItems(gh: GitHubData, now: number): FeedItem[] {
  const repoByFull = new Map(gh.repos.map((r) => [r.fullName.toLowerCase(), r]));
  const groups = new Map<string, { n: number; n7: number; last: string }>();
  for (const c of gh.commits) {
    const g = groups.get(c.repo) ?? { n: 0, n7: 0, last: c.date };
    g.n++;
    if (now - new Date(c.date).getTime() < WEEK) g.n7++;
    if (c.date > g.last) g.last = c.date;
    groups.set(c.repo, g);
  }

  const profileRepo = `${site.handle}/${site.handle}`.toLowerCase();
  return [...groups.entries()]
    .filter(([full]) => full.toLowerCase() !== profileRepo)
    .map(([full, g]) => {
      const repo = repoByFull.get(full.toLowerCase());
      const [owner, name] = full.split("/");
      const mine = owner.toLowerCase() === site.handle.toLowerCase();
      const curated = mine ? headlines[name] : undefined;
      const isNew = repo && now - new Date(repo.createdAt).getTime() < 30 * 864e5;
      const title =
        curated?.title ??
        (!mine
          ? `${g.n} commits to ${full}`
          : repo?.description
            ? trim(`${name}${isNew ? " goes public" : ""}: ${repo.description}`)
            : `${g.n} commits land in ${name}`);
      const stars = repo?.stars ?? 0;
      return {
        id: `gh:${full}`,
        title,
        href: `https://github.com/${full}`,
        domain: mine ? `github.com/${name}` : `github.com/${full}`,
        line: curated?.line,
        date: g.last,
        commits7d: g.n7,
        commits: g.n,
        stars,
        kind: "github" as const,
        score: rank(g.n7 * 2 + g.n * 0.3 + stars * 5, g.last, now),
      };
    });
}

function hfItems(hf: HfData, now: number): FeedItem[] {
  return hf.repos.map((r) => {
    const curated = headlines[r.id];
    const name = r.id.split("/")[1];
    const label = r.kind === "space" ? "space" : r.kind;
    return {
      id: `hf:${r.id}`,
      title: curated?.title ?? `${name}: new ${label} on Hugging Face`,
      href: r.url,
      domain: "hf.co",
      line: curated?.line,
      date: r.lastModified,
      downloads: r.downloads,
      likes: r.likes,
      kind: r.kind,
      score: rank(6 + (r.downloads ?? 0) / 25 + r.likes * 5, r.lastModified, now),
    };
  });
}

function weeklyBuckets(gh: GitHubData | null, now: number): number[] {
  const weeks = Array<number>(13).fill(0);
  for (const c of gh?.commits ?? []) {
    const i = 12 - Math.floor((now - new Date(c.date).getTime()) / WEEK);
    if (i >= 0 && i < 13) weeks[i]++;
  }
  return weeks;
}

export const getHomeData = cache(async (): Promise<HomeData> => {
  const [gh, hf] = await Promise.all([getGitHub(), getHf()]);
  const now = Date.now();
  const sinceMs = now - WINDOW_DAYS * 864e5;

  const posts: FeedItem[] = manualShips.map((m) => ({
    id: `post:${m.id}`,
    title: m.title,
    href: m.href,
    domain: m.source,
    line: m.line,
    date: `${m.date}T12:00:00Z`,
    kind: "post",
    score: rank(8, `${m.date}T12:00:00Z`, now),
  }));

  const feed = [...(gh ? githubItems(gh, now) : []), ...(hf ? hfItems(hf, now) : []), ...posts]
    .filter((i) => new Date(i.date).getTime() >= sinceMs)
    .sort((a, b) => b.score - a.score);

  // "Shipped" = went public in the window: new repos worth naming, new HF repos, posts.
  const ships: Ship[] = [
    ...(gh?.repos ?? [])
      .filter((r) => !r.fork && new Date(r.createdAt).getTime() >= sinceMs && (r.description || headlines[r.name]))
      .map((r) => ({
        date: r.createdAt,
        title: headlines[r.name]?.title ?? trim(`${r.name}: ${r.description}`, 80),
        href: r.homepage || r.url,
        domain: `github.com/${r.name}`,
      })),
    ...(hf?.repos ?? [])
      .filter((r) => new Date(r.createdAt).getTime() >= sinceMs)
      .map((r) => ({
        date: r.createdAt,
        title: headlines[r.id]?.title ?? r.id.split("/")[1],
        href: r.url,
        domain: "hf.co",
      })),
    ...manualShips.map((m) => ({ date: `${m.date}T12:00:00Z`, title: m.title, href: m.href, domain: m.source })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  const stamps = [gh?.fetchedAt, hf?.fetchedAt].filter(Boolean) as string[];

  return {
    feed,
    ships,
    weekly: weeklyBuckets(gh, now),
    stats: {
      commits: gh ? gh.commitTotal : null,
      reposPushed: gh
        ? gh.repos.filter((r) => !r.fork && new Date(r.pushedAt).getTime() >= sinceMs).length
        : null,
      hfDownloads: hf ? hf.repos.reduce((s, r) => s + (r.downloads ?? 0), 0) : null,
      firstCommit: gh?.firstCommit ?? null,
    },
    stars: Object.fromEntries((gh?.repos ?? []).map((r) => [r.name, r.stars])),
    hf: hf?.repos ?? [],
    generatedAt: new Date(now).toISOString(),
    updatedAt: stamps.sort()[0] ?? null,
    sources: { github: !!gh, hf: !!hf },
  };
});
