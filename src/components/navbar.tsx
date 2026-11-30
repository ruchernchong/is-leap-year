"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { BRAND_NAME } from "@/constants";

const links: { label: string; href: Route }[] = [
  { label: "Leap years", href: "/leap-years" },
  { label: "Docs", href: "/docs" },
  { label: "Tools", href: "/tools" },
  { label: "Status", href: "/status" },
  { label: "Contact", href: "/contact" },
];

export const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-7 gap-y-3 px-4 py-5 sm:px-8"
    >
      <Link
        href="/"
        className="font-display mr-auto flex items-center gap-2.5 text-[19px] font-extrabold tracking-tight"
      >
        <Logo />
        {BRAND_NAME}
      </Link>
      {links.map(({ label, href }) => {
        const current = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={
              current
                ? "text-ink text-[15px] font-semibold"
                : "text-muted hover:text-ink text-[15px] motion-safe:transition-colors"
            }
          >
            {label}
          </Link>
        );
      })}
      <Link
        href="/tools"
        className="bg-ink text-surface hover:bg-ink-hover active:bg-ink-pressed inline-flex min-h-10 items-center rounded-sm px-4 text-sm font-semibold motion-safe:transition-colors"
      >
        Try the API
      </Link>
    </nav>
  );
};
