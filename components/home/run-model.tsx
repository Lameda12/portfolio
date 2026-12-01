"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export function RunModel({ command, page }: { command: string; page: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const copyRef = useRef<HTMLButtonElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Run my Kazakh model →</Button>
      </DialogTrigger>
      <DialogContent
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          copyRef.current?.focus();
        }}
      >
        <DialogHeader>
          <DialogTitle>Run LFM3-1.7B-Kazakh locally</DialogTitle>
          <DialogDescription>
            A 1.1 GB Q4_K_M build of my Kazakh fine-tune of Liquid AI&apos;s LFM3-1.7B. Needs Ollama 0.40.12 or newer.
          </DialogDescription>
        </DialogHeader>
        <Input label="Run" value={command} readOnly classNames={{ root: "inline-field", input: "text-[15px]" }} />
        <DialogFooter>
          <Button ref={copyRef} onClick={copy}>{copied ? "Copied" : "Copy command"}</Button>
          <a className="text-link" href={page} target="_blank" rel="noopener noreferrer">
            Model page ↗
          </a>
        </DialogFooter>
        <p className="dialog-note">
          Fluent Kazakh, weak on facts. The model card says to pair it with retrieval for factual questions.
        </p>
      </DialogContent>
    </Dialog>
  );
}
