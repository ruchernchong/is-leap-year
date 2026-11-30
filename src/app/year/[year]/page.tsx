import type { Metadata, Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { BreadcrumbList, FAQPage, Graph } from "schema-dts";
import { FebruaryCard } from "@/components/february-card";
import { StructuredData } from "@/components/structured-data";
import { Terminal } from "@/components/terminal";
import { BRAND_NAME, DOMAIN_NAME } from "@/constants";
import {
  findNextGregorianLeapYear,
  findPreviousGregorianLeapYear,
  isGregorianLeapYear,
  isJulianLeapYear,
} from "@/utils/leap-year";

const MIN_YEAR = 1582;
const MAX_YEAR = 9999;

// Prerender the years people ask about most; the rest render on first visit
export const generateStaticParams = () =>
  Array.from({ length: 201 }, (_, index) => ({ year: String(1900 + index) }));

/** Accepts only plain four-digit years the API also accepts, so /year/02024 and /year/abc are 404s. */
const parseYear = (param: string) => {
  if (!/^\d{4}$/.test(param)) return null;
  const year = Number(param);
  return year >= MIN_YEAR && year <= MAX_YEAR ? year : null;
};

const weekday = (year: number, month: number, day: number) =>
  new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month, day)),
  );

const describe = (year: number) => {
  const leap = isGregorianLeapYear(year);
  const answer = leap
    ? `Yes. ${year} is a leap year. It has 366 days, and February ${year} has 29 days.`
    : `No. ${year} is not a leap year. It has 365 days, and February ${year} has 28 days.`;
  return { leap, answer };
};

export const generateMetadata = async ({
  params,
}: PageProps<"/year/[year]">): Promise<Metadata> => {
  const year = parseYear((await params).year);
  if (year === null) notFound();
  const { answer } = describe(year);
  const title = `Is ${year} a Leap Year?`;
  const description = `${answer} See which rule decides it, what day February 29 falls on, and the leap years before and after.`;

  return {
    title,
    description,
    openGraph: { title, description, url: `/year/${year}`, type: "article" },
    twitter: { card: "summary_large_image", title, description },
    alternates: { canonical: `/year/${year}` },
  };
};

const yearHref = (year: number) => `/year/${year}` as Route;

const YearContent = async ({
  params,
}: {
  params: PageProps<"/year/[year]">["params"];
}) => {
  const year = parseYear((await params).year);
  if (year === null) notFound();

  const { leap, answer } = describe(year);
  const julianLeap = isJulianLeapYear(year);
  const previous = findPreviousGregorianLeapYear(year);
  const next = findNextGregorianLeapYear(year);
  const by4 = year % 4 === 0;
  const by100 = year % 100 === 0;
  const by400 = year % 400 === 0;

  const steps: { question: string; result: boolean; verdict?: string }[] = [
    {
      question: `Is ${year} divisible by 4?`,
      result: by4,
      verdict: by4 ? undefined : "Not a leap year.",
    },
  ];
  if (by4) {
    steps.push({
      question: `Is ${year} divisible by 100?`,
      result: by100,
      verdict: by100 ? undefined : "Leap year.",
    });
  }
  if (by4 && by100) {
    steps.push({
      question: `Is ${year} divisible by 400?`,
      result: by400,
      verdict: by400 ? "Leap year." : "Not a leap year.",
    });
  }

  const facts: [label: string, value: string][] = [
    ["Days in the year", leap ? "366" : "365"],
    ["Days in February", leap ? "29" : "28"],
    ["January 1", weekday(year, 0, 1)],
    leap
      ? ["February 29", weekday(year, 1, 29)]
      : ["February 28", weekday(year, 1, 28)],
    ["December 31", weekday(year, 11, 31)],
    ["Julian calendar", julianLeap ? "Leap year" : "Not a leap year"],
  ];

  const nearby = Array.from({ length: 11 }, (_, index) => year - 5 + index)
    .filter((y) => y !== year && y >= MIN_YEAR && y <= MAX_YEAR)
    .map((y) => ({ year: y, leap: isGregorianLeapYear(y) }));

  // Century and millennium jumps keep every year from 1582 to 9999 within a few clicks
  const acrossCenturies = [-1000, -100, 100, 1000]
    .map((offset) => year + offset)
    .filter((y) => y >= MIN_YEAR && y <= MAX_YEAR)
    .map((y) => ({ year: y, leap: isGregorianLeapYear(y) }));

  const url = `https://${DOMAIN_NAME}/year/${year}`;
  const structuredData: Graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        url,
        mainEntity: [
          {
            "@type": "Question",
            name: `Is ${year} a leap year?`,
            acceptedAnswer: { "@type": "Answer", text: answer },
          },
          {
            "@type": "Question",
            name: `How many days are in February ${year}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `February ${year} has ${leap ? 29 : 28} days.`,
            },
          },
          {
            "@type": "Question",
            name: `When is the next leap year after ${year}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `The next leap year after ${year} is ${next}.`,
            },
          },
        ],
      } satisfies FAQPage,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: BRAND_NAME,
            item: `https://${DOMAIN_NAME}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Leap years",
            item: `https://${DOMAIN_NAME}/leap-years`,
          },
          { "@type": "ListItem", position: 3, name: String(year), item: url },
        ],
      } satisfies BreadcrumbList,
    ],
  };

  return (
    <>
      <StructuredData data={structuredData} />
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 pt-12 pb-20 sm:px-8">
        <section className="flex flex-wrap items-start gap-12">
          <header className="flex min-w-0 flex-[1_1_480px] flex-col gap-4">
            <nav aria-label="Breadcrumb" className="text-muted text-sm">
              <Link href="/leap-years" className="hover:text-ink">
                Leap years
              </Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">{year}</span>
            </nav>
            <h1 className="font-display text-[44px] leading-[1.02] font-extrabold tracking-[-0.04em] sm:text-[64px]">
              Is {year} a leap year?
            </h1>
            <p className="font-display text-[34px] leading-none font-extrabold tracking-tight">
              {leap ? "Yes." : "No."}
            </p>
            <p className="text-muted max-w-[60ch] text-xl leading-[1.55]">
              {answer.replace(/^(Yes|No)\. /, "")}
            </p>
          </header>
          <div className="min-w-0 flex-[0_1_440px]">
            <FebruaryCard year={year} />
          </div>
        </section>

        <section className="border-line flex flex-col gap-4 border-t pt-10">
          <h2 className="font-display text-2xl font-bold">
            How the rule decides
          </h2>
          <ol className="flex flex-col">
            {steps.map((step) => (
              <li
                key={step.question}
                className="border-line flex flex-wrap items-baseline gap-x-6 gap-y-1 border-t py-3.5 text-[17px] last:border-b"
              >
                <span className="min-w-0 flex-[1_1_280px]">
                  {step.question}
                </span>
                <span className="w-10 font-mono font-semibold">
                  {step.result ? "Yes" : "No"}
                </span>
                <span className="text-muted min-w-0 flex-[1_1_160px]">
                  {step.verdict ?? "Keep going."}
                </span>
              </li>
            ))}
          </ol>
          {by100 && !by400 && (
            <p className="text-muted max-w-[65ch] text-[17px] leading-relaxed">
              {year} divides by 4, so a quick <code>year % 4</code> check calls
              it a leap year. It is a century year not divisible by 400, so the
              Gregorian calendar skips it.
              {julianLeap &&
                ` The Julian calendar has no such exception, which is why ${year} is a leap year there.`}
            </p>
          )}
          <p className="text-muted max-w-[65ch] text-[17px] leading-relaxed">
            <Link href="/leap-year" className="text-accent-text font-semibold">
              Read why the 4, 100 and 400 rules exist
            </Link>
            .
          </p>
        </section>

        <section className="border-line flex flex-col gap-4 border-t pt-10">
          <h2 className="font-display text-2xl font-bold">
            {year} at a glance
          </h2>
          <dl className="grid gap-x-8 sm:grid-cols-2">
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="border-line flex justify-between gap-4 border-t py-3.5 text-[17px]"
              >
                <dt className="text-muted">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          {year < 1923 && (
            <p className="text-muted max-w-[65ch] text-[17px] leading-relaxed">
              Weekdays use the Gregorian calendar. Not every country had adopted
              it in {year}: Britain and its colonies switched in 1752, Russia in
              1918 and Greece in 1923.
            </p>
          )}
        </section>

        <section className="border-line flex flex-col gap-4 border-t pt-10">
          <h2 className="font-display text-2xl font-bold">
            Leap years before and after
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { label: "Previous leap year", value: previous },
              { label: "Next leap year", value: next },
            ]
              .filter(({ value }) => value >= MIN_YEAR && value <= MAX_YEAR)
              .map(({ label, value }) => (
                <Link
                  key={label}
                  href={yearHref(value)}
                  className="border-line bg-raised hover:bg-raised-hover flex flex-col gap-1 rounded-lg border p-6 motion-safe:transition-colors"
                >
                  <span className="text-muted text-sm font-semibold">
                    {label}
                  </span>
                  <span className="font-display text-4xl font-extrabold tracking-tight">
                    {value}
                  </span>
                  <span className="text-muted text-sm">
                    Leap year {value}: February has 29 days
                  </span>
                </Link>
              ))}
          </div>
          <ul
            aria-label="Nearby years"
            className="grid grid-cols-[repeat(auto-fill,minmax(76px,1fr))] gap-2"
          >
            {nearby.map((item) => (
              <li key={item.year}>
                <Link
                  href={yearHref(item.year)}
                  className={
                    item.leap
                      ? "bg-cell hover:bg-raised-hover flex min-h-11 items-center justify-center rounded-sm font-mono text-[15px] font-semibold motion-safe:transition-colors"
                      : "text-muted hover:text-ink border-line flex min-h-11 items-center justify-center rounded-sm border font-mono text-[15px] motion-safe:transition-colors"
                  }
                >
                  {item.year}
                  <span className="sr-only">
                    {item.leap ? " (leap year)" : " (common year)"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/leap-years"
            className="text-accent-text font-semibold underline-offset-4 hover:underline"
          >
            See every leap year →
          </Link>
        </section>

        {acrossCenturies.length > 0 && (
          <section className="border-line flex flex-col gap-4 border-t pt-10">
            <h2 className="font-display text-2xl font-bold">
              The same year in other centuries
            </h2>
            <ul>
              {acrossCenturies.map((item) => (
                <li
                  key={item.year}
                  className="border-line flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t py-3.5 text-[17px] last:border-b"
                >
                  <Link
                    href={yearHref(item.year)}
                    className="font-semibold underline-offset-4 hover:underline"
                  >
                    Is {item.year} a leap year?
                  </Link>
                  <span className="text-muted">{item.leap ? "Yes" : "No"}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="border-line flex flex-col gap-4 border-t pt-10">
          <h2 className="font-display text-2xl font-bold">Ask the API</h2>
          <p className="text-muted max-w-[65ch] text-[17px] leading-relaxed">
            Quantum LeapCore™ will confirm this for {year} as often as you like.
            Or{" "}
            <Link
              href="/leap-year-code"
              className="text-accent-text font-semibold"
            >
              do it in one line of your own code
            </Link>
            .
          </p>
          <Terminal
            title={`GET /api/check/${year}`}
            copy={`curl https://${DOMAIN_NAME}/api/check/${year}`}
          >
            <span className="text-term-muted">$</span> curl {DOMAIN_NAME}
            /api/check/{year}
            {"\n\n{\n"}
            {'  "status": 200,\n  "data": {\n    "isLeapYear": '}
            <span className="text-term-accent">{String(leap)}</span>
            {`,\n    "daysInFebruary": ${leap ? 29 : 28},\n    "nextLeapYear": ${next},\n    "yearChecked": ${year}\n  }\n}`}
          </Terminal>
        </section>
      </div>
    </>
  );
};

// Years outside the prerendered set resolve params at request time, so they stream in behind this boundary
const YearPage = ({ params }: PageProps<"/year/[year]">) => (
  <Suspense
    fallback={<div className="mx-auto min-h-screen max-w-6xl px-4 sm:px-8" />}
  >
    <YearContent params={params} />
  </Suspense>
);

export default YearPage;
