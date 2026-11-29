import type React from "react";

interface TerminalProps {
  title: string;
  status?: string;
  children: React.ReactNode;
}

/** A dark request/response block. Stays dark in both themes. */
export const Terminal = ({ title, status, children }: TerminalProps) => (
  <div className="bg-term text-term-ink overflow-hidden rounded-lg font-mono text-[15px] leading-[1.75]">
    <div className="border-term-line text-term-muted flex gap-2 border-b px-5 py-3.5 text-xs">
      <span className="grow">{title}</span>
      {status && <span>{status}</span>}
    </div>
    <pre className="overflow-x-auto p-6 font-mono">{children}</pre>
  </div>
);
