"use client";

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
  const years = Array.from({ length: 10 }, (_, index) => start + index);
  const leapCount = years.filter(
    (year) => year >= 1582 && isGregorianLeapYear(year),
  ).length;
  const button =
    "inline-flex min-h-11 cursor-pointer items-center rounded-md border border-line-strong px-6 font-semibold text-[15px] disabled:cursor-not-allowed disabled:opacity-40";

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
            onClick={() => setStart(Math.max(FIRST_DECADE, start - 10))}
          >
            ← Earlier
          </button>
          <button
            type="button"
            className={button}
            disabled={start >= LAST_DECADE}
            onClick={() => setStart(Math.min(LAST_DECADE, start + 10))}
          >
            Later →
          </button>
        </div>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-2.5">
        {years.map((year) => {
          const leap = year >= 1582 && isGregorianLeapYear(year);
          return (
            <div
              key={year}
              className={`flex flex-col gap-2 rounded-md border p-4 ${leap ? "border-ink bg-ink text-surface" : "border-line bg-raised"}`}
            >
              <b className="font-display text-[26px] leading-none font-bold tracking-tight">
                {year}
              </b>
              <span className="text-xs font-semibold tracking-wide">
                {label(year)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
