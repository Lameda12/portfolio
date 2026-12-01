import { REVALIDATE, site } from "@/lib/site";

// Live Hugging Face data from the public Hub API, refreshed by ISR.
// `downloads` from the API is the last 30 days; we show downloadsAllTime.

const API = "https://huggingface.co/api";

// Internal Soup experiment artifacts, kept off the site on purpose.
const HIDDEN = [/e4-part2-calibration-adapters/];

export type HfKind = "model" | "dataset" | "space";

export type HfRepo = {
  id: string;
  kind: HfKind;
  url: string;
  downloads: number | null; // all time; spaces have none
  likes: number;
  createdAt: string;
  lastModified: string;
};

export type HfData = { repos: HfRepo[]; fetchedAt: string };

type Raw = {
  id: string;
  private?: boolean;
  downloadsAllTime?: number;
  likes?: number;
  createdAt: string;
  lastModified: string;
};

const PATH: Record<HfKind, string> = { model: "models", dataset: "datasets", space: "spaces" };
const URL_PREFIX: Record<HfKind, string> = { model: "", dataset: "datasets/", space: "spaces/" };

async function list(kind: HfKind): Promise<HfRepo[]> {
  const params = new URLSearchParams({ author: site.hf, limit: "100" });
  const fields = ["likes", "createdAt", "lastModified", "private"];
  if (kind !== "space") fields.push("downloadsAllTime");
  for (const f of fields) params.append("expand[]", f);

  const res = await fetch(`${API}/${PATH[kind]}?${params}`, { next: { revalidate: REVALIDATE, tags: ["hf"] } });
  if (!res.ok) throw new Error(`Hugging Face ${res.status} for ${kind}s`);
  const rows = (await res.json()) as Raw[];
  return rows
    .filter((r) => !r.private && !HIDDEN.some((re) => re.test(r.id)))
    .map((r) => ({
      id: r.id,
      kind,
      url: `https://huggingface.co/${URL_PREFIX[kind]}${r.id}`,
      downloads: kind === "space" ? null : (r.downloadsAllTime ?? 0),
      likes: r.likes ?? 0,
      createdAt: r.createdAt,
      lastModified: r.lastModified,
    }));
}

export async function getHf(): Promise<HfData | null> {
  const results = await Promise.allSettled((["model", "dataset", "space"] as const).map(list));
  const ok = results.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
  results.forEach((r) => r.status === "rejected" && console.error("[hf]", r.reason));
  if (results.every((r) => r.status === "rejected")) return null;
  return { repos: ok, fetchedAt: new Date().toISOString() };
}
