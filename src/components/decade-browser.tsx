"use client";

import type { Route } from "next";
import Link from "next/link";
import { useState } from "react";
import { isGregorianLeapYear } from "@/utils/leap-year";

const FIRST_DECADE = 1580;
const LAST_DECADE = 9990;

const label = (year: number) => {
  if (year < 1582) return "PRE-GREGORIAN";
  if (isGregorianLeapYear(year)) {
    return year % 100 === 0 ? "LEAP · 400 RULE" : "LEAP";
  }
  return year % 100 === 0 ? "SKIPPED" : "COMMON";
};

export const DecadeBrowser = ({ initialDecade }: { initialDecade: number }) => {
  const [start, setStart] = useState(initialDecade);
  // Which way the last page went, so the new decade slides in from that side
  const [direction, setDirection] = useState<"earlier" | "later">();
  const page = (next: number, to: "earlier" | "later") => {
    setDirection(to);
    setStart(next);
  };
  const years = Array.from({ length: 10 }, (_, index) => start + index);
  const leapCount = years.filter(
    (year) => year >= 1582 && isGregorianLeapYear(year),
  ).length;
  const button =
    "inline-flex min-h-11 cursor-pointer items-center rounded-md border border-line-strong px-6 font-semibold text-[15px] enabled:hover:border-ink enabled:hover:bg-raised-hover disabled:cursor-not-allowed disabled:opacity-40 motion-safe:transition-colors";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-2xl font-bold">Decade browser</h2>
          <p className="text-muted text-[17px]" aria-live="polite">
            {start}–{start + 9}: {leapCount} leap years.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className={button}
            disabled={start <= FIRST_DECADE}
            onClick={() => page(Math.max(FIRST_DECADE, start - 10), "earlier")}
          >
            ← Earlier
          </button>
          <button
            type="button"
            className={button}
            disabled={start >= LAST_DECADE}
            onClick={() => page(Math.min(LAST_DECADE, start + 10), "later")}
          >
            Later →
          </button>
        </div>
      </div>
      <div
        key={start}
        className={`grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-2.5 ${direction ? `motion-reduce:animate-fade ${direction === "earlier" ? "motion-safe:animate-from-left" : "motion-safe:animate-from-right"}` : ""}`}
      >
        {years.map((year) => {
          const leap = year >= 1582 && isGregorianLeapYear(year);
          const tile = `flex flex-col gap-2 rounded-md border p-4 ${leap ? "border-ink bg-ink text-surface" : "border-line bg-raised"}`;
          const content = (
            <>
              <b className="font-display text-[26px] leading-none font-bold tracking-tight">
                {year}
              </b>
              <span className="text-xs font-semibold tracking-wide">
                {label(year)}
              </span>
            </>
          );
          // Years before the Gregorian calendar have no page to link to
          return year < 1582 ? (
            <div key={year} className={tile}>
              {content}
            </div>
          ) : (
            <Link
              key={year}
              href={`/year/${year}` as Route}
              className={`${tile} ${leap ? "hover:bg-ink-hover" : "hover:bg-raised-hover"} motion-safe:transition-colors`}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </div>
  );
};
