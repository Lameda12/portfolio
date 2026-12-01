import { REVALIDATE, site } from "@/lib/site";

// Live GitHub data, fetched at build time and refreshed by ISR.
// Uses the search API so one query covers every public repo:
//   search/repositories  user:Lameda12          (repos, stars, pushed_at)
//   search/commits       author:Lameda12 >= 13w (commits for the stat line and feed)
//   search/commits       oldest first, 1 item   (first public commit, for the day counter)
// Commit search only sees default branches of public repos.
// Set GITHUB_TOKEN on Vercel to lift the unauthenticated search limit (10/min).

const API = "https://api.github.com";
export const WINDOW_DAYS = 91; // 13 weeks

export type Repo = {
  name: string;
  fullName: string;
  description: string | null;
  url: string;
  homepage: string | null;
  stars: number;
  pushedAt: string;
  createdAt: string;
  fork: boolean;
};

export type Commit = { repo: string; date: string; message: string; url: string };

export type GitHubData = {
  repos: Repo[];
  commits: Commit[];
  commitTotal: number; // total in the window, may exceed commits.length
  firstCommit: string | null;
  since: string;
  fetchedAt: string;
};

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

async function get<T>(path: string, params: Record<string, string>): Promise<T> {
  const url = `${API}${path}?${new URLSearchParams(params)}`;
  const res = await fetch(url, { headers: headers(), next: { revalidate: REVALIDATE, tags: ["github"] } });
  if (!res.ok) throw new Error(`GitHub ${res.status} for ${path}`);
  return res.json() as Promise<T>;
}

type RawRepo = {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  pushed_at: string;
  created_at: string;
  fork: boolean;
};
type RawCommit = {
  html_url: string;
  commit: { message: string; author: { date: string } };
  repository: { full_name: string };
};
type Search<T> = { total_count: number; items: T[] };

async function getRepos(): Promise<Repo[]> {
  const out: Repo[] = [];
  for (let page = 1; page <= 3; page++) {
    const r = await get<Search<RawRepo>>("/search/repositories", {
      q: `user:${site.handle} fork:true`,
      sort: "updated",
      per_page: "100",
      page: String(page),
    });
    out.push(
      ...r.items.map((x) => ({
        name: x.name,
        fullName: x.full_name,
        description: x.description,
        url: x.html_url,
        homepage: x.homepage || null,
        stars: x.stargazers_count,
        pushedAt: x.pushed_at,
        createdAt: x.created_at,
        fork: x.fork,
      })),
    );
    if (out.length >= r.total_count || r.items.length < 100) break;
  }
  return out;
}

async function getCommits(since: string): Promise<{ commits: Commit[]; total: number }> {
  const commits: Commit[] = [];
  let total = 0;
  for (let page = 1; page <= 5; page++) {
    const r = await get<Search<RawCommit>>("/search/commits", {
      q: `author:${site.handle} author-date:>=${since}`,
      sort: "author-date",
      order: "desc",
      per_page: "100",
      page: String(page),
    });
    total = r.total_count;
    commits.push(
      ...r.items.map((c) => ({
        repo: c.repository.full_name,
        date: c.commit.author.date,
        message: c.commit.message.split("\n")[0],
        url: c.html_url,
      })),
    );
    if (commits.length >= total || r.items.length < 100) break;
  }
  return { commits, total };
}

async function getFirstCommit(): Promise<string | null> {
  const r = await get<Search<RawCommit>>("/search/commits", {
    q: `author:${site.handle}`,
    sort: "author-date",
    order: "asc",
    per_page: "1",
  });
  return r.items[0]?.commit.author.date ?? null;
}

export async function getGitHub(): Promise<GitHubData | null> {
  const since = new Date(Date.now() - WINDOW_DAYS * 864e5).toISOString().slice(0, 10);
  const [repos, commits, first] = await Promise.allSettled([getRepos(), getCommits(since), getFirstCommit()]);
  for (const r of [repos, commits, first]) {
    if (r.status === "rejected") console.error("[github]", r.reason);
  }
  if (repos.status === "rejected" && commits.status === "rejected") return null;
  return {
    repos: repos.status === "fulfilled" ? repos.value : [],
    commits: commits.status === "fulfilled" ? commits.value.commits : [],
    commitTotal: commits.status === "fulfilled" ? commits.value.total : 0,
    firstCommit: first.status === "fulfilled" ? first.value : null,
    since,
    fetchedAt: new Date().toISOString(),
  };
}
