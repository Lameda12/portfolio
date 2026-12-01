"use client";

import { useRef, useState } from "react";

// Email row in Links: click copies the address, falls back to mailto.
export function CopyRow({ value, label }: { value: string; label: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  return (
    <a
      className="link-row"
      href={`mailto:${value}`}
      onClick={async (e) => {
        if (!navigator.clipboard) return;
        e.preventDefault();
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setDone(false), 1800);
        } catch {
          window.location.href = `mailto:${value}`;
        }
      }}
    >
      <span className="link-name">{label}</span>
      <span className="link-handle" aria-live="polite">
        {done ? "Copied" : value}
      </span>
      <span className="link-arrow" aria-hidden>
        {done ? "" : "copy"}
      </span>
    </a>
  );
}
