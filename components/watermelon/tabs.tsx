"use client";

// Adapted from Watermelon UI's continuous-tabs (ui.watermelon.sh): button tabs
// with a sliding active fill. Rewritten without motion so it ships no animation
// library, and every panel is server-rendered (the original renders null until
// mounted, which shifts layout).

import { Children, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export function Tabs({ labels, children, id }: { labels: string[]; children: ReactNode; id: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const panels = Children.toArray(children);

  function onKey(e: KeyboardEvent, i: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (i + (e.key === "ArrowRight" ? 1 : labels.length - 1)) % labels.length;
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <div className="tabs">
      <div className="tablist" role="tablist" style={{ ["--n" as string]: labels.length }}>
        <span className="tab-fill" aria-hidden style={{ transform: `translateX(${active * 100}%)` }} />
        {labels.map((label, i) => (
          <button
            key={label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {label}
          </button>
        ))}
      </div>
      {panels.map((panel, i) => (
        <div key={i} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={i !== active}>
          {panel}
        </div>
      ))}
    </div>
  );
}
