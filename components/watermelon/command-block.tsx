"use client";

// Adapted from two Watermelon UI registry components (ui.watermelon.sh):
//   continuous-tabs: sliding active pill across tabs
//   copy-confirm:    copy button that swaps icon and label to a confirm state
// Rewritten without motion/framer-motion and lucide to keep the homepage JS
// small, and every panel renders on the server so there is no layout shift
// (the original continuous-tabs renders null until mounted).

import { useRef, useState, type KeyboardEvent } from "react";

type Command = { id: string; label: string; cmd: string };

export function CommandBlock({ commands }: { commands: Command[] }) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(commands[active].cmd);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function onKey(e: KeyboardEvent, i: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (i + (e.key === "ArrowRight" ? 1 : commands.length - 1)) % commands.length;
    setActive(next);
    setCopied(false);
    tabs.current[next]?.focus();
  }

  return (
    <div className="cmd">
      <div className="cmd-tabs" role="tablist" aria-label="Try it">
        {commands.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`cmd-tab-${c.id}`}
            aria-selected={i === active}
            aria-controls={`cmd-panel-${c.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => {
              setActive(i);
              setCopied(false);
            }}
            onKeyDown={(e) => onKey(e, i)}
          >
            {c.label}
          </button>
        ))}
        <span
          className="cmd-pill"
          aria-hidden
          style={{ transform: `translateX(${active * 100}%)`, width: `${100 / commands.length}%` }}
        />
      </div>
      <div className="cmd-body">
        {commands.map((c, i) => (
          <pre
            key={c.id}
            role="tabpanel"
            id={`cmd-panel-${c.id}`}
            aria-labelledby={`cmd-tab-${c.id}`}
            hidden={i !== active}
            tabIndex={0}
          >
            <span className="cmd-prompt" aria-hidden>
              ${" "}
            </span>
            {c.cmd}
          </pre>
        ))}
        <button className="cmd-copy" data-copied={copied} onClick={copy} aria-live="polite">
          <span className="cmd-copy-icon" aria-hidden>
            {copied ? "✓" : "⧉"}
          </span>
          {copied ? "copied" : "copy"}
        </button>
      </div>
    </div>
  );
}
