"use client";

import type { Route } from "next";
import Link from "next/link";
import type React from "react";
import { useEffect, useState } from "react";
import { CompareTable } from "@/components/compare-table";
import { FebruaryCard } from "@/components/february-card";
import { Terminal } from "@/components/terminal";
import { isGregorianLeapYear } from "@/utils/leap-year";

const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const explain = (year: number) => {
  const leap = isGregorianLeapYear(year);
  if (leap && year % 400 === 0) {
    return "Divisible by 400, so it is a leap year after all. February has 29 days.";
  }
  if (!leap && year % 100 === 0) {
    return "Divisible by 100 but not 400, so it is skipped. Your code may disagree.";
  }
  return leap
    ? "February has 29 days that year. Plan accordingly."
    : "February has 28 days that year. Sorry.";
};

const nextLeapDay = () => {
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  let year = now.getFullYear();
  while (!(isGregorianLeapYear(year) && Date.UTC(year, 1, 29) >= today)) {
    year++;
  }
  const target = Date.UTC(year, 1, 29);
  return {
    days: Math.round((target - today) / 86_400_000),
    weekday: WEEKDAY_NAMES[new Date(target).getUTCDay()],
  };
};

interface YearExplorerProps {
  initialYear: number;
  /** The live request counter, rendered on the server and passed through. */
  counter: React.ReactNode;
}

/** The homepage: the answer, the checker, February, and the developer section that follows the checked year. */
export const YearExplorer = ({ initialYear, counter }: YearExplorerProps) => {
  const [input, setInput] = useState(String(initialYear));
  const parsed = Number.parseInt(input, 10);
  const valid = /^\d{4}$/.test(input) && parsed >= 1582 && parsed <= 9999;
  const year = valid ? parsed : initialYear;
  const leap = isGregorianLeapYear(year);
  const answer = valid ? String(leap) : "invalid";
  // Motion never plays on first paint. Each flag turns on in the same render that
  // first re-keys its element, because adding an animation class to an element
  // already on screen would start the animation without anything having changed.
  const initialLeap = isGregorianLeapYear(initialYear);
  const [moved, setMoved] = useState({
    answer: false,
    leap: false,
    year: false,
  });
  if (
    (!moved.answer && answer !== String(initialLeap)) ||
    (!moved.leap && leap !== initialLeap) ||
    (!moved.year && year !== initialYear)
  ) {
    setMoved({
      answer: moved.answer || answer !== String(initialLeap),
      leap: moved.leap || leap !== initialLeap,
      year: moved.year || year !== initialYear,
    });
  }
  const [next, setNext] = useState<ReturnType<typeof nextLeapDay>>();
  // Today's date belongs to the visitor, so the countdown is computed after hydration
  useEffect(() => setNext(nextLeapDay()), []);
  const presets = [
    ...new Set(["1900", "2000", "2024", String(initialYear), "2100"]),
  ];
  const showError = input.length === 4 && !valid;

  return (
    <>
      <section className="mx-auto flex max-w-6xl flex-wrap items-center gap-14 px-4 pt-14 pb-18 sm:px-8">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-5">
          <div className="flex flex-col gap-3">
            <p className="text-muted text-xl font-medium">
              Is {valid ? year : "that"} a leap year?
            </p>
            <h1 className="font-display text-[clamp(120px,22vw,280px)] leading-[0.82] font-extrabold tracking-[-0.06em]">
              <span
                key={answer}
                className={`inline-block ${moved.answer ? "motion-safe:animate-rise motion-reduce:animate-fade" : ""}`}
              >
                {valid ? (leap ? "Yes." : "No.") : "…"}
              </span>
            </h1>
            {/* Reserves the longest explanation's lines so switching years doesn't shift the page */}
            <p className="mt-4 min-h-[3lh] max-w-[500px] text-[22px] leading-normal sm:min-h-[2lh]">
              {valid
                ? explain(year)
                : "Enter a four-digit year from 1582 to 9999."}
            </p>
            {/* Always one line tall, so an invalid year doesn't shift the page */}
            <p className="flex min-h-[1lh] flex-wrap gap-x-6 text-base">
              {valid && (
                <Link
                  href={`/year/${year}` as Route}
                  className="text-accent-text font-semibold underline-offset-4 hover:underline"
                >
                  Everything about {year} →
                </Link>
              )}
              <Link
                href="/leap-year"
                className="text-muted hover:text-ink font-semibold underline-offset-4 hover:underline"
              >
                How leap years work
              </Link>
            </p>
          </div>
          {/* Reserves the line before hydration so the layout doesn't shift */}
          <p className="text-muted min-h-[1lh] text-base">
            {next &&
              `The next February 29 is a ${next.weekday}, ${next.days} days from today.`}
          </p>
          <div className="flex max-w-[520px] flex-col gap-2.5">
            <label htmlFor="year" className="text-sm font-semibold">
              Check any year from 1582 to 9999
            </label>
            <input
              id="year"
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={input}
              onChange={(event) =>
                setInput(event.target.value.replace(/\D/g, "").slice(0, 4))
              }
              aria-invalid={showError}
              aria-describedby={showError ? "year-error" : undefined}
              className={`bg-raised font-display w-full min-w-0 rounded-md border px-4.5 py-3 text-[30px] font-bold ${showError ? "border-wrong" : "border-line-strong"}`}
            />
            {showError && (
              <span
                id="year-error"
                className="text-wrong text-sm font-semibold"
              >
                Enter a four-digit year from 1582 to 9999.
              </span>
            )}
            <div className="flex flex-wrap gap-2">
              {presets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  aria-pressed={preset === input}
                  onClick={() => setInput(preset)}
                  className="border-line-strong not-aria-pressed:hover:border-ink not-aria-pressed:hover:bg-raised-hover aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-surface min-h-11 cursor-pointer rounded-full border px-4 text-sm font-semibold motion-safe:transition-colors"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="min-w-0 flex-[0_1_440px]">
          <FebruaryCard year={year} animate={moved.leap} />
        </div>
      </section>

      <section className="border-line border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-start gap-12 px-4 py-18 sm:px-8">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5">
            <p className="text-accent-text text-sm font-semibold">
              For developers
            </p>
            <h2 className="font-display text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] sm:text-[44px]">
              Your code probably gets 1900 wrong.
            </h2>
            <p className="text-muted max-w-[65ch] text-[17px] leading-relaxed">
              Quantum LeapCore™ applies all three Gregorian rules, so you never
              have to. {counter} questions answered so far.
            </p>
            <CompareTable />
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <Link
                href="/leap-year-code"
                className="text-accent-text font-semibold underline-offset-4 hover:underline"
              >
                Get the check right in your language →
              </Link>
              <Link
                href="/docs"
                className="text-accent-text font-semibold underline-offset-4 hover:underline"
              >
                Read the API docs →
              </Link>
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_440px]">
            <Terminal
              title={`GET /api/check/${year}`}
              status="live"
              copy={`curl https://isleapyear.app/api/check/${year}`}
            >
              <span className="text-term-muted">$</span> curl
              isleapyear.app/api/check/{year}
              {/* A new year re-keys the response, so it fades in like a fresh reply */}
              <span key={year} className={moved.year ? "animate-fade" : ""}>
                {"\n\n{\n"}
                {'  "status": 200,\n  "data": {\n    "isLeapYear": '}
                <span className="text-term-accent">{String(leap)}</span>
                {`,\n    "daysInFebruary": ${leap ? 29 : 28},\n    "yearChecked": ${year}\n  }\n}`}
              </span>
            </Terminal>
          </div>
        </div>
      </section>
    </>
  );
};
