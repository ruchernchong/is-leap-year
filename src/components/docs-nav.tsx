"use client";

import { useEffect, useState } from "react";

interface DocsNavProps {
  links: { id: string; label: string; mono?: boolean }[];
}

/** Below the sticky sidebar's top edge (top-6) plus a little, so a section counts once its heading reaches the top. */
const OFFSET = 96;

/** "On this page" for the docs, marking the section being read. */
export const DocsNav = ({ links }: DocsNavProps) => {
  const [current, setCurrent] = useState(links[0]?.id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      // The last section's heading may never reach the top, so the page bottom selects it
      if (atBottom) {
        setCurrent(links[links.length - 1]?.id);
        return;
      }
      let active = links[0]?.id;
      for (const { id } of links) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= OFFSET) active = id;
      }
      setCurrent(active);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [links]);

  return (
    <nav
      aria-label="On this page"
      className="flex flex-[1_1_220px] flex-col text-[15px] md:sticky md:top-6"
    >
      <p className="text-muted mb-2 text-xs font-semibold tracking-wider uppercase">
        On this page
      </p>
      {links.map(({ id, label, mono }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === current ? "location" : undefined}
          className={`text-muted hover:text-ink aria-[current=location]:border-ink aria-[current=location]:text-ink border-l-2 border-transparent py-2 pl-3 motion-safe:transition-colors ${mono ? "font-mono text-[13px]" : ""}`}
        >
          {label}
        </a>
      ))}
    </nav>
  );
};
