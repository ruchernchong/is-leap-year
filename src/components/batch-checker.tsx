"use client";

import { useState } from "react";
import { CompareTable } from "@/components/compare-table";
import { isGregorianLeapYear } from "@/utils/leap-year";

const MAX_YEARS = 100;

export const BatchChecker = () => {
  const [text, setText] = useState("1900, 1996, 2000, 2024, 2026, 2100");

  const tokens = text.split(/[\s,]+/).filter(Boolean);
  const years = tokens
    .filter((token) => /^\d{1,4}$/.test(token))
    .map(Number)
    .filter((year) => year >= 1582 && year <= 9999)
    .slice(0, MAX_YEARS);
  const skipped = tokens.length - years.length;
  const wrong = years.filter(
    (year) => (year % 4 === 0) !== isGregorianLeapYear(year),
  ).length;

  return (
    <div className="flex flex-wrap items-start gap-12">
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
        <h2 className="font-display text-2xl font-bold">Batch checker</h2>
        <p className="text-muted text-[17px] leading-relaxed">
          Paste up to 100 years. We flag every one where{" "}
          <code className="text-ink font-mono">year % 4</code> would have lied
          to you.
        </p>
        <label htmlFor="batch-years" className="text-sm font-semibold">
          Years, separated by commas or new lines
        </label>
        <textarea
          id="batch-years"
          rows={5}
          value={text}
          onChange={(event) => setText(event.target.value)}
          aria-describedby="batch-note"
          className="border-line-strong bg-raised w-full resize-y rounded-md border px-4 py-3.5 font-mono text-lg leading-relaxed font-medium"
        />
        <span id="batch-note" role="status" className="text-muted text-sm">
          {years.length} years checked. {wrong} would have fooled year % 4.
          {skipped > 0 &&
            ` ${skipped} skipped: outside 1582–9999 or over the limit of ${MAX_YEARS}.`}
        </span>
      </div>
      <div className="min-w-0 flex-[1_1_520px]">
        {years.length > 0 ? (
          <CompareTable years={years} />
        ) : (
          <div className="border-line bg-raised text-muted rounded-lg border p-6">
            Add a year from 1582 to 9999 to see results.
          </div>
        )}
      </div>
    </div>
  );
};
