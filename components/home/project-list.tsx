"use client";

import { useState } from "react";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export type Row = { name: string; line: string; href: string; stat?: string; note?: string };
export type Group = { label: string; rows: Row[] };

export function ProjectList({ groups }: { groups: Group[] }) {
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const filtered = groups.map((g) => ({
    ...g,
    rows: needle ? g.rows.filter((r) => `${r.name} ${r.line} ${r.note ?? ""}`.toLowerCase().includes(needle)) : g.rows,
  }));
  const total = filtered.reduce((s, g) => s + g.rows.length, 0);

  return (
    <div className="projects">
      <Input
        label="Filter"
        placeholder="kazakh, mcp, browser…"
        value={q}
        onChange={setQ}
        rightIcon={<span aria-live="polite">{total} shown</span>}
        className="filter"
        classNames={{ root: "inline-field" }}
      />
      {filtered.map((g) => (
        <div key={g.label} className="group" hidden={g.rows.length === 0}>
          <h3 className="group-label">{g.label}</h3>
          <div className="group-rows">
            {g.rows.map((r) => (
              <Card key={r.name} className="row-card">
                <CardHeader>
                  <CardTitle>
                    <a className="stretched" href={r.href} target="_blank" rel="noopener noreferrer">
                      {r.name}
                    </a>
                  </CardTitle>
                  <CardDescription>{r.line}</CardDescription>
                  <CardAction>
                    {r.stat && <span>{r.stat} </span>}
                    <span aria-hidden>↗</span>
                  </CardAction>
                </CardHeader>
                {r.note && (
                  <CardContent>
                    <p className="row-note">{r.note}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      ))}
      {total === 0 && <p className="empty">Nothing matches “{q}”.</p>}
    </div>
  );
}
