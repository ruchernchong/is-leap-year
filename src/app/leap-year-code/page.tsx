import type { Metadata, Route } from "next";
import Link from "next/link";
import type React from "react";
import type { TechArticle, WithContext } from "schema-dts";
import { DocsNav } from "@/components/docs-nav";
import { PageHeader } from "@/components/page-header";
import { StructuredData } from "@/components/structured-data";
import { Terminal } from "@/components/terminal";
import { BRAND_NAME, DOMAIN_NAME } from "@/constants";

const DESCRIPTION =
  "How to check for a leap year in JavaScript, TypeScript, Python, Java, C#, Go, Rust, PHP, Ruby, Swift, Kotlin, C, SQL, Excel and Bash, plus the leap year bugs to avoid.";

export const metadata: Metadata = {
  title: "Leap Year Check in Every Language: Code Examples",
  description: DESCRIPTION,
  openGraph: {
    title: `Leap Year Code in Every Language | ${BRAND_NAME}`,
    description: DESCRIPTION,
    url: "/leap-year-code",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: `Leap Year Code in Every Language | ${BRAND_NAME}`,
    description: DESCRIPTION,
  },
  alternates: {
    canonical: "/leap-year-code",
  },
};

interface Language {
  id: string;
  name: string;
  note: React.ReactNode;
  code: string;
}

const Code = ({ children }: { children: React.ReactNode }) => (
  <code className="text-ink font-mono text-[0.92em]">{children}</code>
);

const LANGUAGES: Language[] = [
  {
    id: "javascript",
    name: "JavaScript and TypeScript",
    note: (
      <>
        There is no built-in function. With Temporal, use{" "}
        <Code>inLeapYear</Code>.
      </>
    ),
    code: `const isLeapYear = (year: number): boolean =>
  (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

// With Temporal
Temporal.PlainDate.from({ year: 2024, month: 1, day: 1 }).inLeapYear; // true`,
  },
  {
    id: "python",
    name: "Python",
    note: (
      <>
        The standard library has <Code>calendar.isleap</Code>.
      </>
    ),
    code: `import calendar

calendar.isleap(2024)  # True
calendar.isleap(1900)  # False

# Or by hand
def is_leap_year(year: int) -> bool:
    return (year % 4 == 0 and year % 100 != 0) or year % 400 == 0`,
  },
  {
    id: "java",
    name: "Java",
    note: (
      <>
        Use <Code>java.time.Year.isLeap</Code>. Avoid the legacy{" "}
        <Code>GregorianCalendar</Code>, which switches to Julian rules before
        1582.
      </>
    ),
    code: `import java.time.Year;

Year.isLeap(2024);    // true
Year.of(1900).isLeap(); // false`,
  },
  {
    id: "csharp",
    name: "C#",
    note: (
      <>
        Use <Code>DateTime.IsLeapYear</Code>. It throws for years outside
        1–9999.
      </>
    ),
    code: `DateTime.IsLeapYear(2024); // true
DateTime.IsLeapYear(1900); // false`,
  },
  {
    id: "go",
    name: "Go",
    note: "The time package does not export a leap year check, so write the expression.",
    code: `func isLeapYear(year int) bool {
	return (year%4 == 0 && year%100 != 0) || year%400 == 0
}`,
  },
  {
    id: "rust",
    name: "Rust",
    note: (
      <>
        The standard library has no date type. With the chrono crate,{" "}
        <Code>NaiveDate::from_ymd_opt(year, 2, 29).is_some()</Code> also works.
      </>
    ),
    code: `fn is_leap_year(year: i32) -> bool {
    (year % 4 == 0 && year % 100 != 0) || year % 400 == 0
}`,
  },
  {
    id: "php",
    name: "PHP",
    note: (
      <>
        <Code>checkdate</Code> returns whether February 29 exists in that year.
      </>
    ),
    code: `checkdate(2, 29, 2024); // true
checkdate(2, 29, 1900); // false`,
  },
  {
    id: "ruby",
    name: "Ruby",
    note: (
      <>
        <Code>Date.leap?</Code> uses Gregorian rules.
      </>
    ),
    code: `require "date"

Date.leap?(2024) # => true
Date.leap?(1900) # => false`,
  },
  {
    id: "swift",
    name: "Swift",
    note: "Foundation has no direct check; the expression is the clearest option.",
    code: `func isLeapYear(_ year: Int) -> Bool {
    (year % 4 == 0 && year % 100 != 0) || year % 400 == 0
}`,
  },
  {
    id: "kotlin",
    name: "Kotlin",
    note: (
      <>
        On the JVM, use <Code>java.time.Year</Code>.
      </>
    ),
    code: `import java.time.Year

Year.of(2024).isLeap // true
Year.of(1900).isLeap // false`,
  },
  {
    id: "c",
    name: "C and C++",
    note: "No standard function. The expression works in both.",
    code: `#include <stdbool.h>

bool is_leap_year(int year) {
    return (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
}`,
  },
  {
    id: "sql",
    name: "SQL",
    note: (
      <>
        This works as written in PostgreSQL, MySQL and SQLite. SQL Server needs
        it inside a <Code>CASE</Code> expression, and Oracle uses{" "}
        <Code>MOD(year, 4)</Code> instead of <Code>%</Code>.
      </>
    ),
    code: `SELECT year,
       (year % 4 = 0 AND year % 100 <> 0) OR year % 400 = 0 AS is_leap_year
FROM years;`,
  },
  {
    id: "excel",
    name: "Excel and Google Sheets",
    note: (
      <>
        Avoid the <Code>DATE(A1, 2, 29)</Code> trick: Excel treats 1900 as a
        leap year for compatibility with Lotus 1-2-3, so it gets 1900 wrong.
      </>
    ),
    code: `=OR(MOD(A1, 400) = 0, AND(MOD(A1, 4) = 0, MOD(A1, 100) <> 0))`,
  },
  {
    id: "bash",
    name: "Bash",
    note: "Arithmetic evaluation returns success for a leap year.",
    code: `is_leap_year() {
  local y=$1
  (( (y % 4 == 0 && y % 100 != 0) || y % 400 == 0 ))
}

is_leap_year 2024 && echo "leap"`,
  },
];

const BUGS: { title: string; body: string }[] = [
  {
    title: "Checking only year % 4",
    body: "It is right for every year between 1901 and 2099, which is why it survives code review. It is wrong for 1900 and 2100.",
  },
  {
    title: "Adding 365 days to get “one year later”",
    body: "It lands a day early across February 29. Use your date library's add-years function, and decide what February 29 plus one year should be (most return February 28).",
  },
  {
    title: "Hard-coding February as 28 days",
    body: "Validation that rejects February 29 locks leaplings out of sign-up forms every four years. Ask the date library how many days the month has.",
  },
  {
    title: "Day-of-year loops that assume 365",
    body: "Microsoft's Zune 30 froze on December 31, 2008 because a loop never handled day 366. Test the last day of a leap year.",
  },
  {
    title: "Certificates and expiry dates on February 29",
    body: "Computing “valid for one year” from February 29 produces February 29 of a common year, which does not exist. A leap day bug of this kind took Microsoft Azure down on February 29, 2012.",
  },
];

const LeapYearCodePage = () => {
  const structuredData: WithContext<TechArticle> = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "How to check for a leap year in every programming language",
    description: DESCRIPTION,
    url: `https://${DOMAIN_NAME}/leap-year-code`,
    proficiencyLevel: "Beginner",
    author: { "@type": "Organization", name: BRAND_NAME },
    isPartOf: {
      "@type": "WebSite",
      name: BRAND_NAME,
      url: `https://${DOMAIN_NAME}`,
    },
  };

  return (
    <>
      <StructuredData data={structuredData} />
      <PageHeader
        eyebrow="For developers"
        title="The leap year check, in every language."
        lead={
          <>
            A year is a leap year if it divides by 4 and not by 100, or if it
            divides by 400 (
            <Link href="/leap-year" className="text-accent-text font-semibold">
              why
            </Link>
            ). Use the standard library where there is one; otherwise it is one
            line:{" "}
            <Code>
              (year % 4 === 0 &amp;&amp; year % 100 !== 0) || year % 400 === 0
            </Code>
          </>
        }
      />
      <div className="mx-auto flex max-w-6xl flex-wrap items-start gap-14 px-4 pb-20 sm:px-8">
        <DocsNav
          links={[
            ...LANGUAGES.map(({ id, name }) => ({ id, label: name })),
            { id: "bugs", label: "Bugs to avoid" },
            { id: "test-years", label: "Years to test" },
          ]}
        />
        <div className="flex min-w-0 flex-[999_1_640px] flex-col gap-14">
          {LANGUAGES.map((language, index) => (
            <section
              key={language.id}
              id={language.id}
              className={`flex scroll-mt-6 flex-col gap-4 ${index > 0 ? "border-line border-t pt-10" : ""}`}
            >
              <h2 className="font-display text-2xl font-bold">
                {language.name}
              </h2>
              <p className="text-muted max-w-[65ch] text-[17px] leading-relaxed">
                {language.note}
              </p>
              <Terminal title={language.name} copy={language.code}>
                {language.code}
              </Terminal>
            </section>
          ))}

          <section
            id="bugs"
            className="border-line flex scroll-mt-6 flex-col gap-4 border-t pt-10"
          >
            <h2 className="font-display text-2xl font-bold">
              Leap year bugs to avoid
            </h2>
            <ul>
              {BUGS.map(({ title, body }) => (
                <li
                  key={title}
                  className="border-line flex flex-col gap-1.5 border-t py-5 last:border-b"
                >
                  <h3 className="font-display text-lg font-bold">{title}</h3>
                  <p className="text-muted max-w-[65ch] text-[17px] leading-relaxed">
                    {body}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section
            id="test-years"
            className="border-line flex scroll-mt-6 flex-col gap-4 border-t pt-10"
          >
            <h2 className="font-display text-2xl font-bold">Years to test</h2>
            <p className="text-muted max-w-[65ch] text-[17px] leading-relaxed">
              Four years cover every branch of the rule. If your function gets
              these right, it is right.
            </p>
            <ul className="grid gap-4 sm:grid-cols-4">
              {[
                ["2024", "true", "divisible by 4"],
                ["2023", "false", "not divisible by 4"],
                ["1900", "false", "century, not by 400"],
                ["2000", "true", "divisible by 400"],
              ].map(([year, result, reason]) => (
                <li key={year}>
                  <Link
                    href={`/year/${year}` as Route}
                    className="border-line bg-raised hover:bg-raised-hover flex flex-col gap-1 rounded-lg border p-5 motion-safe:transition-colors"
                  >
                    <span className="font-display text-3xl font-extrabold">
                      {year}
                    </span>
                    <span className="font-mono text-sm">{result}</span>
                    <span className="text-muted text-sm">{reason}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-muted max-w-[65ch] text-[17px] leading-relaxed">
              Need a list to test against? Every year is in the{" "}
              <Link
                href="/leap-years"
                className="text-accent-text font-semibold"
              >
                list of leap years
              </Link>
              . Or skip all of this and{" "}
              <Link href="/docs" className="text-accent-text font-semibold">
                call the API
              </Link>
              , which has never once got 1900 wrong.
            </p>
          </section>
        </div>
      </div>
    </>
  );
};

export default LeapYearCodePage;
