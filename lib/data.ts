import { cache } from "react";
import { getGitHub } from "@/lib/github";
import { getHf, type HfRepo } from "@/lib/hf";

export type Week = { start: string; commits: number };

export type HomeData = {
  weeks: Week[] | null; // 6 weeks, oldest first; null when GitHub is down
  stars: Record<string, number>; // repo name -> stars
  hf: HfRepo[];
  generatedAt: string;
  updatedAt: string | null;
  sources: { github: boolean; hf: boolean };
};

const WEEK = 7 * 864e5;

export const getHomeData = cache(async (): Promise<HomeData> => {
  const [gh, hf] = await Promise.all([getGitHub(), getHf()]);
  const now = Date.now();

  let weeks: Week[] | null = null;
  if (gh?.commitsOk) {
    weeks = Array.from({ length: 6 }, (_, i) => ({
      start: new Date(now - (6 - i) * WEEK).toISOString(),
      commits: 0,
    }));
    for (const c of gh.commits) {
      const i = 5 - Math.floor((now - Date.parse(c.date)) / WEEK);
      if (i >= 0 && i < 6) weeks[i].commits++;
    }
  }

  const stamps = [gh?.fetchedAt, hf?.fetchedAt].filter(Boolean) as string[];
  return {
    weeks,
    stars: Object.fromEntries((gh?.repos ?? []).map((r) => [r.name, r.stars])),
    hf: hf?.repos ?? [],
    generatedAt: new Date(now).toISOString(),
    updatedAt: stamps.sort()[0] ?? null,
    sources: { github: !!gh, hf: !!hf },
  };
});
