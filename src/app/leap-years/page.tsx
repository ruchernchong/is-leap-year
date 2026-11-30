import type { Metadata, Route } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import type { Dataset, FAQPage, Graph } from "schema-dts";
import { PageHeader } from "@/components/page-header";
import { StructuredData } from "@/components/structured-data";
import { BRAND_NAME, DOMAIN_NAME } from "@/constants";
import {
  findNextGregorianLeapYear,
  findPreviousGregorianLeapYear,
  isGregorianLeapYear,
} from "@/utils/leap-year";

const FIRST = 1584;
const LAST = 2400;

const DESCRIPTION = `Every Gregorian leap year from ${FIRST} to ${LAST}, grouped by century, with the century years that are skipped (1700, 1800, 1900, 2100, 2200, 2300).`;

export const metadata: Metadata = {
  title: `List of Leap Years (${FIRST}–${LAST})`,
  description: DESCRIPTION,
  openGraph: {
    title: `List of Leap Years | ${BRAND_NAME}`,
    description: DESCRIPTION,
    url: "/leap-years",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `List of Leap Years | ${BRAND_NAME}`,
    description: DESCRIPTION,
  },
  alternates: {
    canonical: "/leap-years",
  },
};

const CENTURIES = Array.from(
  { length: (LAST - 1500) / 100 + 1 },
  (_, index) => 1500 + index * 100,
).map((start) => {
  const years: { year: number; leap: boolean }[] = [];
  for (
    let year = Math.max(start, FIRST);
    year <= Math.min(start + 99, LAST);
    year += 4
  ) {
    years.push({ year, leap: isGregorianLeapYear(year) });
  }
  return { start, years };
});

const TOTAL = CENTURIES.flatMap(({ years }) => years).filter(
  ({ leap }) => leap,
).length;

const yearHref = (year: number) => `/year/${year}` as Route;

const LeapYearsPage = async () => {
  "use cache";
  cacheLife("max");

  const currentYear = new Date().getFullYear();
  const previous = isGregorianLeapYear(currentYear)
    ? currentYear
    : findPreviousGregorianLeapYear(currentYear);
  const next = findNextGregorianLeapYear(currentYear);
  const url = `https://${DOMAIN_NAME}/leap-years`;

  const structuredData: Graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dataset",
        name: `Gregorian leap years ${FIRST}–${LAST}`,
        description: DESCRIPTION,
        url,
        temporalCoverage: `${FIRST}/${LAST}`,
        creator: { "@type": "Organization", name: BRAND_NAME },
        isAccessibleForFree: true,
      } satisfies Dataset,
      {
        "@type": "FAQPage",
        url,
        mainEntity: [
          {
            "@type": "Question",
            name: "When is the next leap year?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `The next leap year is ${next}. February ${next} has 29 days.`,
            },
          },
          {
            "@type": "Question",
            name: "Which century years are not leap years?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Century years not divisible by 400: 1700, 1800, 1900, 2100, 2200 and 2300. 1600, 2000 and 2400 are leap years.",
            },
          },
        ],
      } satisfies FAQPage,
    ],
  };

  return (
    <>
      <StructuredData data={structuredData} />
      <PageHeader
        eyebrow="Reference"
        title="Every leap year, in order."
        lead={`All ${TOTAL} Gregorian leap years from ${FIRST}, the first after the calendar began, to ${LAST}. Skipped century years are struck through. Select a year for the details.`}
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 pb-20 sm:px-8">
        <dl className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Last leap year", year: previous },
            { label: "Next leap year", year: next },
            { label: "Next skipped century", year: 2100 },
          ].map(({ label, year }) => (
            <div
              key={label}
              className="border-line bg-raised flex flex-col gap-1 rounded-lg border p-6"
            >
              <dt className="text-muted text-sm font-semibold">{label}</dt>
              <dd>
                <Link
                  href={yearHref(year)}
                  className="font-display text-4xl font-extrabold tracking-tight hover:underline"
                >
                  {year}
                </Link>
              </dd>
            </div>
          ))}
        </dl>

        <p className="text-muted max-w-[65ch] text-[17px] leading-relaxed">
          A year is a leap year if it divides by 4, except century years, which
          must also divide by 400. That makes 97 leap years in every 400.{" "}
          <Link href="/leap-year" className="text-accent-text font-semibold">
            Why the rules work this way
          </Link>
          .
        </p>

        {CENTURIES.map(({ start, years }) => (
          <section
            key={start}
            aria-labelledby={`c${start}`}
            className="border-line flex flex-col gap-4 border-t pt-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id={`c${start}`} className="font-display text-2xl font-bold">
                {start}s
              </h2>
              <span className="text-muted text-sm">
                {years.filter(({ leap }) => leap).length} leap years
              </span>
            </div>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(76px,1fr))] gap-2">
              {years.map(({ year, leap }) => (
                <li key={year}>
                  <Link
                    href={yearHref(year)}
                    className={
                      leap
                        ? "bg-cell hover:bg-raised-hover flex min-h-11 items-center justify-center rounded-sm font-mono text-[15px] motion-safe:transition-colors"
                        : "border-muted text-muted hover:text-ink flex min-h-11 items-center justify-center rounded-sm border border-dashed font-mono text-[15px] line-through motion-safe:transition-colors"
                    }
                  >
                    {year}
                    {!leap && (
                      <span className="sr-only"> (not a leap year)</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
};

export default LeapYearsPage;
