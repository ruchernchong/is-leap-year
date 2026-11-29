"use client";

import type React from "react";
import { useEffect, useState } from "react";

interface TerminalProps {
  title: string;
  status?: string;
  /** Text the Copy button puts on the clipboard; no button without it. */
  copy?: string;
  children: React.ReactNode;
}

const LABELS = { idle: "Copy", copied: "Copied ✓", failed: "Copy failed" };

/** A dark request/response block. Stays dark in both themes. */
export const Terminal = ({ title, status, copy, children }: TerminalProps) => {
  const [state, setState] = useState<keyof typeof LABELS>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 1500);
    return () => clearTimeout(timer);
  }, [state]);

  const onCopy = () => {
    if (!copy) return;
    navigator.clipboard.writeText(copy).then(
      () => setState("copied"),
      () => setState("failed"),
    );
  };

  return (
    <div className="bg-term text-term-ink overflow-hidden rounded-lg font-mono text-[15px] leading-[1.75]">
      <div className="border-term-line text-term-muted flex items-center gap-2 border-b px-5 py-3.5 text-xs">
        <span className="grow">{title}</span>
        {status && <span>{status}</span>}
        {copy && (
          <button
            type="button"
            onClick={onCopy}
            className={`hover:bg-term-raised hover:text-term-ink -my-1 ml-2 min-h-6 cursor-pointer rounded-sm px-2 font-sans font-semibold motion-safe:transition-colors ${state === "idle" ? "" : "text-term-ink"}`}
          >
            {LABELS[state]}
          </button>
        )}
        <span role="status" className="sr-only">
          {state === "copied" ? "Copied to clipboard" : ""}
          {state === "failed" ? "Copy failed" : ""}
        </span>
      </div>
      <pre className="overflow-x-auto p-6 font-mono">{children}</pre>
    </div>
  );
};
