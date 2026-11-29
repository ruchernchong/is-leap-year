import type React from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
}

export const PageHeader = ({ eyebrow, title, lead }: PageHeaderProps) => (
  <header className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pt-12 pb-10 sm:px-8">
    <p className="text-accent-text text-sm font-semibold">{eyebrow}</p>
    <h1 className="font-display text-[44px] leading-[1.02] font-extrabold tracking-[-0.04em] sm:text-[64px]">
      {title}
    </h1>
    {lead && (
      <p className="text-muted max-w-[640px] text-xl leading-[1.55]">{lead}</p>
    )}
  </header>
);
