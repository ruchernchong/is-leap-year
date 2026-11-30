import type { Metadata, Route } from "next";
import Link from "next/link";
import type React from "react";
import type { Article, FAQPage, Graph } from "schema-dts";
import { CompareTable } from "@/components/compare-table";
import { PageHeader } from "@/components/page-header";
import { StructuredData } from "@/components/structured-data";
import { BRAND_NAME, DOMAIN_NAME } from "@/constants";

const DESCRIPTION =
  "A leap year has 366 days. In the Gregorian calendar a year is a leap year if it divides by 4, except century years, which must also divide by 400. Here is why.";

export const metadata: Metadata = {
  title: "What Is a Leap Year? The 4, 100 and 400 Rules Explained",
  description: DESCRIPTION,
  openGraph: {
    title: `What Is a Leap Year? | ${BRAND_NAME}`,
    description: DESCRIPTION,
    url: "/leap-year",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: `What Is a Leap Year? | ${BRAND_NAME}`,
    description: DESCRIPTION,
  },
  alternates: {
    canonical: "/leap-year",
  },
};

const FAQ: { question: string; answer: string }[] = [
  {
    question: "How many days are in a leap year?",
    answer:
      "366. A common year has 365. The extra day is February 29, so February has 29 days instead of 28.",
  },
  {
    question: "Is 2100 a leap year?",
    answer:
      "No. 2100 divides by 4 and by 100, but not by 400, so it is a common year. The same goes for 2200 and 2300. The next century leap year is 2400.",
  },
  {
    question: "Was 2000 a leap year?",
    answer:
      "Yes. 2000 divides by 400, which overrides the century rule. It was the first century leap year since 1600.",
  },
  {
    question: "How often does a leap year happen?",
    answer:
      "Usually every four years. The gap stretches to eight years around century years that are skipped, such as 1896 to 1904 and 2096 to 2104.",
  },
  {
    question: "How many leap years are there in a century?",
    answer:
      "24 or 25. The century 1901–2000 has 25, because 2000 divides by 400. The century 2001–2100 has 24, because 2100 is skipped. Every 400 years have exactly 97.",
  },
  {
    question: "Why is the extra day added to February?",
    answer:
      "February was the last month of the early Roman year, so calendar corrections went there. Julius Caesar's reform in 46 BC kept the extra day in February, and the Gregorian calendar inherited it.",
  },
  {
    question: "Is a leap year the same as a leap second?",
    answer:
      "No. A leap year adds a day to keep the calendar in step with the seasons. A leap second added one second to UTC to keep clocks in step with the Earth's rotation. Leap seconds are due to be discontinued by 2035.",
  },
  {
    question: "What are people born on February 29 called?",
    answer:
      "Leaplings, or leapers. The chance of being born on February 29 is about 1 in 1,461. In common years most celebrate on February 28 or March 1; some places fix the date in law, and Hong Kong, for example, uses March 1.",
  },
];

const RULES: {
  step: string;
  title: string;
  body: string;
  examples: number[];
}[] = [
  {
    step: "1",
    title: "Divisible by 4: leap year",
    body: "Most years that divide evenly by 4 are leap years.",
    examples: [2024, 2028, 2032],
  },
  {
    step: "2",
    title: "Divisible by 100: not a leap year",
    body: "Century years are the exception. They are common years, even though they divide by 4.",
    examples: [1700, 1800, 1900, 2100],
  },
  {
    step: "3",
    title: "Divisible by 400: leap year after all",
    body: "Century years that also divide by 400 are leap years again.",
    examples: [1600, 2000, 2400],
  },
];

const ADOPTION: [region: string, year: string, detail: string][] = [
  [
    "Spain, Portugal, Italy, Poland",
    "1582",
    "October 4 was followed by October 15.",
  ],
  ["France", "1582", "December 9 was followed by December 20."],
  [
    "Great Britain and its colonies",
    "1752",
    "September 2 was followed by September 14. That included the American colonies.",
  ],
  [
    "Sweden",
    "1753",
    "After a failed gradual switch that produced a February 30 in 1712.",
  ],
  ["Japan", "1873", "Replaced its lunisolar calendar."],
  ["Russia", "1918", "January 31 was followed by February 14."],
  ["Greece", "1923", "The last European country to switch for civil use."],
];

const OTHER_CALENDARS: [calendar: string, rule: string][] = [
  ["Julian", "Every year divisible by 4 is a leap year. No exceptions."],
  [
    "Hebrew",
    "7 leap years in every 19-year cycle add a 13th month (Adar I), keeping festivals in their seasons.",
  ],
  [
    "Chinese",
    "Roughly 7 years in 19 add a leap month, placed by astronomical rules rather than a fixed pattern.",
  ],
  [
    "Islamic (tabular)",
    "11 years in every 30 add a day to the last month. The calendar is purely lunar and does not follow the seasons.",
  ],
];

const sectionClass = "flex flex-col gap-4 border-line border-t pt-10";
const proseClass = "text-muted max-w-[65ch] text-[17px] leading-relaxed";

const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className="font-display scroll-mt-6 text-2xl font-bold">
    {children}
  </h2>
);

const LeapYearPage = () => {
  const url = `https://${DOMAIN_NAME}/leap-year`;
  const structuredData: Graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "What Is a Leap Year? The 4, 100 and 400 Rules Explained",
        description: DESCRIPTION,
        url,
        author: { "@type": "Organization", name: BRAND_NAME },
        publisher: { "@type": "Organization", name: BRAND_NAME },
        isPartOf: {
          "@type": "WebSite",
          name: BRAND_NAME,
          url: `https://${DOMAIN_NAME}`,
        },
      } satisfies Article,
      {
        "@type": "FAQPage",
        url,
        mainEntity: FAQ.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      } satisfies FAQPage,
    ],
  };

  return (
    <>
      <StructuredData data={structuredData} />
      <PageHeader
        eyebrow="The rules"
        title="What is a leap year?"
        lead="A leap year has 366 days instead of 365. The extra day is February 29. In the Gregorian calendar, a year is a leap year if it divides by 4, except century years, which must also divide by 400."
      />
      <article className="mx-auto flex max-w-6xl flex-col gap-14 px-4 pb-20 sm:px-8">
        <section className="flex flex-col gap-6">
          <H2 id="rules">The three rules</H2>
          <ol className="grid gap-4 sm:grid-cols-3">
            {RULES.map((rule) => (
              <li
                key={rule.step}
                className="border-line bg-raised flex flex-col gap-2 rounded-lg border p-6"
              >
                <span className="text-muted font-mono text-sm">
                  Rule {rule.step}
                </span>
                <h3 className="font-display text-xl font-bold">{rule.title}</h3>
                <p className="text-muted leading-relaxed">{rule.body}</p>
                <p className="flex flex-wrap gap-x-3 font-mono text-sm">
                  {rule.examples.map((year) => (
                    <Link
                      key={year}
                      href={`/year/${year}` as Route}
                      className="underline-offset-4 hover:underline"
                    >
                      {year}
                    </Link>
                  ))}
                </p>
              </li>
            ))}
          </ol>
          <p className={proseClass}>
            Each rule overrides the one before it. The shortcut that only checks
            rule 1 gets every skipped century wrong:
          </p>
          <CompareTable years={[2024, 2025, 1900, 2000, 2100]} />
          <p className={proseClass}>
            Check any year with the{" "}
            <Link href="/" className="text-accent-text font-semibold">
              year checker
            </Link>
            , browse the{" "}
            <Link href="/leap-years" className="text-accent-text font-semibold">
              full list of leap years
            </Link>
            , or copy the{" "}
            <Link
              href="/leap-year-code"
              className="text-accent-text font-semibold"
            >
              code for your language
            </Link>
            .
          </p>
        </section>

        <section className={sectionClass}>
          <H2 id="why">Why leap years exist</H2>
          <p className={proseClass}>
            The Earth takes about 365.2422 days to go round the Sun from one
            spring equinox to the next. That is the tropical year, and it is the
            one the seasons follow. A 365-day calendar falls behind by almost a
            quarter of a day every year: about one day every four years, and
            nearly a month every century. Leave it long enough and July ends up
            in winter.
          </p>
          <p className={proseClass}>
            Adding a day every four years makes the average calendar year 365.25
            days. That is close, but about 11 minutes too long.
          </p>
        </section>

        <section className={sectionClass}>
          <H2 id="exceptions">Why centuries are different</H2>
          <p className={proseClass}>
            The Julian calendar, introduced by Julius Caesar in 46 BC, used only
            the divisible-by-4 rule. Its extra 11 minutes a year added up to a
            full day roughly every 128 years. By the 16th century the calendar
            was about 10 days ahead of the equinox, which mattered to the Church
            because the date of Easter depends on it.
          </p>
          <p className={proseClass}>
            Pope Gregory XIII&rsquo;s reform of 1582 fixed both problems. It
            dropped 10 days at once, and it removed three leap days every 400
            years by skipping century years not divisible by 400. That gives 97
            leap years per 400 years and an average year of 365.2425 days, which
            is about 27 seconds longer than the tropical year. The calendar now
            drifts by about one day every 3,000 years or so.
          </p>
          <div className="border-line bg-raised overflow-x-auto rounded-lg border">
            <table className="w-full border-collapse text-[15px]">
              <thead>
                <tr className="text-left">
                  {["Calendar", "Leap years per 400", "Average year"].map(
                    (heading) => (
                      <th
                        key={heading}
                        className="text-muted px-4 py-3 text-xs font-semibold tracking-wider uppercase"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {[
                  ["No leap years", "0", "365 days"],
                  ["Julian", "100", "365.25 days"],
                  ["Gregorian", "97", "365.2425 days"],
                  ["Tropical year (actual)", "—", "≈ 365.2422 days"],
                ].map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, index) => (
                      <td
                        key={cell}
                        className={`border-line border-t px-4 py-3 ${index > 0 ? "font-mono" : ""}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={sectionClass}>
          <H2 id="adoption">When countries switched</H2>
          <p className={proseClass}>
            The Gregorian calendar was not adopted everywhere at once, so the
            same date can mean different days in historical records. Each
            country skipped the days its calendar had drifted by.
          </p>
          <ul>
            {ADOPTION.map(([region, year, detail]) => (
              <li
                key={region}
                className="border-line flex flex-wrap gap-x-6 gap-y-1 border-t py-3.5 text-[17px] leading-relaxed last:border-b"
              >
                <Link
                  href={`/year/${year}` as Route}
                  className="w-14 font-mono underline-offset-4 hover:underline"
                >
                  {year}
                </Link>
                <span className="min-w-0 flex-[1_1_220px] font-semibold">
                  {region}
                </span>
                <span className="text-muted min-w-0 flex-[2_1_320px]">
                  {detail}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className={sectionClass}>
          <H2 id="other-calendars">Leap years in other calendars</H2>
          <p className={proseClass}>
            Other calendars solve the same problem differently. Lunisolar
            calendars add a whole month rather than a day.
          </p>
          <ul>
            {OTHER_CALENDARS.map(([calendar, rule]) => (
              <li
                key={calendar}
                className="border-line flex flex-wrap gap-x-6 gap-y-1 border-t py-3.5 text-[17px] leading-relaxed last:border-b"
              >
                <span className="min-w-0 flex-[1_1_180px] font-semibold">
                  {calendar}
                </span>
                <span className="text-muted min-w-0 flex-[3_1_360px]">
                  {rule}
                </span>
              </li>
            ))}
          </ul>
          <p className={proseClass}>
            The{" "}
            <Link
              href="/docs#calendar"
              className="text-accent-text font-semibold"
            >
              calendar endpoint
            </Link>{" "}
            checks Gregorian, Julian, Hebrew and Chinese years.
          </p>
        </section>

        <section className={sectionClass}>
          <H2 id="faq">Frequently asked questions</H2>
          <dl className="flex flex-col">
            {FAQ.map(({ question, answer }) => (
              <div
                key={question}
                className="border-line flex flex-col gap-1.5 border-t py-5 last:border-b"
              >
                <dt className="font-display text-lg font-bold">{question}</dt>
                <dd className={proseClass}>{answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>
    </>
  );
};

export default LeapYearPage;
