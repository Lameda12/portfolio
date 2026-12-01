"use client";

// Adapted from Watermelon UI's copy-confirm (ui.watermelon.sh): the label swaps
// to a confirmation after copying. CSS-only transition, no motion library.
// Falls back to a normal link when the clipboard is unavailable.

import { useRef, useState, type ReactNode } from "react";

export function CopyLink({
  value,
  href,
  children,
  copied = "copied ✓",
  className,
}: {
  value: string;
  href: string;
  children: ReactNode;
  copied?: ReactNode;
  className?: string;
}) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  return (
    <a
      className={className}
      href={href}
      data-copied={done}
      title={value}
      onClick={async (e) => {
        if (!navigator.clipboard) return;
        e.preventDefault();
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setDone(false), 1800);
        } catch {
          window.location.href = href;
        }
      }}
    >
      <span className="copy-label" aria-live="polite">
        {done ? copied : children}
      </span>
    </a>
  );
}
