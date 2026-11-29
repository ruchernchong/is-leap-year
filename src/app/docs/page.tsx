import type { Metadata } from "next";
import type React from "react";
import type { TechArticle, WithContext } from "schema-dts";
import { PageHeader } from "@/components/page-header";
import { StructuredData } from "@/components/structured-data";
import { Terminal } from "@/components/terminal";
import { BRAND_NAME, DOMAIN_NAME } from "@/constants";

export const metadata: Metadata = {
  title: "API Documentation",
  description:
    "Complete documentation for the IsLeapYear API. Learn how to integrate our high-performance leap year detection service into your applications.",
  openGraph: {
    title: `API Documentation | ${BRAND_NAME}`,
    description:
      "Complete documentation for the IsLeapYear API. Learn how to integrate our high-performance leap year detection service into your applications.",
    url: "/docs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `API Documentation | ${BRAND_NAME}`,
    description:
      "Complete documentation for the IsLeapYear API. Learn how to integrate our high-performance leap year detection service into your applications.",
  },
  alternates: {
    canonical: "/docs",
  },
};

interface Endpoint {
  id: string;
  method: "GET" | "POST";
  path: string;
  description: string;
  params: [name: string, location: string, description: string][];
  example: string[];
}

const ENDPOINTS: Endpoint[] = [
  {
    id: "check",
    method: "GET",
    path: "/api/check",
    description:
      "Checks the current year, so you never have to know what year it is.",
    params: [["—", "—", "None. It already knows."]],
    example: [
      "$ curl https://isleapyear.app/api/check",
      "",
      '{ "status": 200, "data": {',
      '  "isLeapYear": false, "daysInFebruary": 28,',
      '  "nextLeapYear": 2028, "yearChecked": 2026',
      "} }",
    ],
  },
  {
    id: "check-year",
    method: "GET",
    path: "/api/check/{year}",
    description: "Checks any Gregorian year.",
    params: [["year", "path", "Required. A year from 1582 to 9999."]],
    example: [
      "$ curl https://isleapyear.app/api/check/2024",
      "",
      '{ "status": 200, "data": {',
      '  "isLeapYear": true, "daysInFebruary": 29,',
      '  "nextLeapYear": 2028, "yearChecked": 2024',
      "} }",
    ],
  },
  {
    id: "batch",
    method: "POST",
    path: "/api/check/batch",
    description:
      "Checks up to 100 years in one request, for when one regret is not enough.",
    params: [
      [
        "years",
        "body",
        "Required. An array of up to 100 years from 1582 to 9999.",
      ],
    ],
    example: [
      "$ curl -X POST https://isleapyear.app/api/check/batch \\",
      `  -H "Content-Type: application/json" -d '{"years":[1900,2000]}'`,
      "",
      '{ "status": 200, "data": { "count": 2, "results": [',
      '  { "yearChecked": 1900, "isLeapYear": false, … },',
      '  { "yearChecked": 2000, "isLeapYear": true, … }',
      "] } }",
    ],
  },
  {
    id: "calendar",
    method: "GET",
    path: "/api/calendar/{type}/check/{year}",
    description:
      "The same question under another calendar. Hebrew and Chinese responses include their month counts.",
    params: [
      ["type", "path", "gregorian, julian, hebrew or chinese."],
      ["year", "path", "Required. A year from 1 to 9999."],
    ],
    example: [
      "$ curl https://isleapyear.app/api/calendar/julian/check/1900",
      "",
      '{ "status": 200, "data": {',
      '  "type": "julian", "isLeapYear": true,',
      '  "daysInFebruary": 29, "yearChecked": 1900',
      "} }",
    ],
  },
  {
    id: "range",
    method: "GET",
    path: "/api/stats/range",
    description:
      "Counts the leap years between two years, and lists them when the range is under 100 years.",
    params: [
      ["start", "query", "Required. 1582 or later."],
      ["end", "query", "Required. On or after start."],
    ],
    example: [
      '$ curl "https://isleapyear.app/api/stats/range?start=2020&end=2030"',
      "",
      '{ "status": 200, "data": {',
      '  "totalYears": 11, "leapYearCount": 3, "leapYearPercentage": 27.27,',
      '  "leapYears": [2020, 2024, 2028]',
      "} }",
    ],
  },
  {
    id: "distribution",
    method: "GET",
    path: "/api/stats/distribution",
    description:
      "Leap years grouped by decade. Defaults to 1900–2100; ranges are capped at 1,000 years.",
    params: [
      ["start", "query", "Optional. Defaults to 1900."],
      ["end", "query", "Optional. Defaults to 2100."],
    ],
    example: [
      '$ curl "https://isleapyear.app/api/stats/distribution"',
      "",
      '{ "status": 200, "data": {',
      '  "startYear": 1900, "endYear": 2100, "distribution": [',
      '    { "decade": "1900s", "leapYears": 2, … }, …',
      "] } }",
    ],
  },
];

const Code = ({ children }: { children: React.ReactNode }) => (
  <code className="text-ink font-mono text-[0.92em]">{children}</code>
);

const Table = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <div className="border-line bg-raised overflow-x-auto rounded-lg border">
    <table className="w-full border-collapse text-[15px]">
      <thead>
        <tr className="text-left">
          {head.map((heading) => (
            <th
              key={heading}
              className="text-muted px-4 py-3 text-xs font-semibold tracking-wider uppercase"
            >
              {heading}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.join("|")}>
            {row.map((cell, index) => (
              <td
                // biome-ignore lint/suspicious/noArrayIndexKey: column position is the identity of a fixed cell
                key={`${index}-${cell}`}
                className={`border-line border-t px-4 py-3 align-top ${index === 0 ? "font-mono" : ""} ${index === 1 ? "text-muted" : ""}`}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const sectionClass =
  "flex scroll-mt-6 flex-col gap-4 border-line border-t pt-10";

const DocsPage = () => {
  const structuredData: WithContext<TechArticle> = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "IsLeapYear API Documentation",
    description:
      "Complete API documentation for integrating leap year detection into your applications.",
    url: `https://${DOMAIN_NAME}/docs`,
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
        eyebrow="API reference"
        title="One question. Six endpoints."
        lead={
          <>
            Every endpoint is a GET or POST against{" "}
            <Code>https://{DOMAIN_NAME}/api</Code>. No keys, no SDK, no excuses.
          </>
        }
      />
      <div className="mx-auto flex max-w-6xl flex-wrap items-start gap-14 px-4 pb-20 sm:px-8">
        <nav
          aria-label="On this page"
          className="flex flex-[1_1_220px] flex-col text-[15px] md:sticky md:top-6"
        >
          <p className="text-muted mb-2 text-xs font-semibold tracking-wider uppercase">
            On this page
          </p>
          <a href="#overview" className="py-2 font-semibold">
            Overview
          </a>
          {ENDPOINTS.map((endpoint) => (
            <a
              key={endpoint.id}
              href={`#${endpoint.id}`}
              className="text-muted hover:text-ink py-2 font-mono text-[13px] motion-safe:transition-colors"
            >
              {endpoint.method} {endpoint.path.replace("/api", "")}
            </a>
          ))}
          <a
            href="#responses"
            className="text-muted hover:text-ink py-2 motion-safe:transition-colors"
          >
            Response format
          </a>
          <a
            href="#errors"
            className="text-muted hover:text-ink py-2 motion-safe:transition-colors"
          >
            Errors and limits
          </a>
        </nav>

        <div className="flex min-w-0 flex-[999_1_640px] flex-col gap-14">
          <section id="overview" className="flex scroll-mt-6 flex-col gap-4">
            <h2 className="font-display text-2xl font-bold">Overview</h2>
            <p className="text-muted max-w-[65ch] text-[17px] leading-relaxed">
              Every response uses the same envelope: a <Code>status</Code>, your{" "}
              <Code>data</Code>, and a <Code>meta.timestamp</Code>. No
              authentication is required. Gregorian endpoints accept years from
              1582, when the calendar was introduced, to 9999.
            </p>
          </section>

          {ENDPOINTS.map((endpoint) => (
            <section
              key={endpoint.id}
              id={endpoint.id}
              className={sectionClass}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-ink text-surface rounded-[6px] px-2 py-1.5 font-mono text-xs font-semibold tracking-wide">
                  {endpoint.method}
                </span>
                <h3 className="font-mono text-xl font-medium break-all">
                  {endpoint.path}
                </h3>
              </div>
              <p className="text-muted max-w-[65ch] text-[17px] leading-relaxed">
                {endpoint.description}
              </p>
              <Table
                head={["Parameter", "In", "Description"]}
                rows={endpoint.params}
              />
              <Terminal
                title="Example"
                status={endpoint.method}
                copy={endpoint.example
                  .slice(0, endpoint.example.indexOf(""))
                  .join("\n")
                  .replace(/^\$ /, "")}
              >
                {endpoint.example.map((line, index) => (
                  <div
                    // biome-ignore lint/suspicious/noArrayIndexKey: fixed example lines that can repeat
                    key={`${endpoint.id}-${index}`}
                    className={index === 0 ? "text-term-muted" : undefined}
                  >
                    {line || " "}
                  </div>
                ))}
              </Terminal>
            </section>
          ))}

          <section id="responses" className={sectionClass}>
            <h2 className="font-display text-2xl font-bold">Response format</h2>
            <Table
              head={["Field", "Type", "Description"]}
              rows={[
                ["isLeapYear", "boolean", "Whether the year is a leap year."],
                [
                  "daysInFebruary",
                  "integer",
                  "28 or 29. Hebrew and Chinese checks return 0, since they have no February.",
                ],
                [
                  "nextLeapYear",
                  "integer",
                  "The next leap year after the one checked.",
                ],
                [
                  "yearChecked",
                  "integer",
                  "The year you asked about, echoed back for reassurance.",
                ],
              ]}
            />
          </section>

          <section id="errors" className={sectionClass}>
            <h2 className="font-display text-2xl font-bold">
              Errors and limits
            </h2>
            <p className="text-muted max-w-[65ch] text-[17px] leading-relaxed">
              Errors return the same envelope with an <Code>error.code</Code>{" "}
              and a plain-language <Code>error.message</Code>. The default limit
              is 100 requests per day, with bursts of up to 5 per second.
            </p>
            <Table
              head={["Status", "Meaning", "Usually because"]}
              rows={[
                [
                  "400",
                  "Bad request",
                  "The year is outside 1582–9999, or the batch has more than 100 years.",
                ],
                [
                  "429",
                  "Too many requests",
                  "You asked more often than February changes.",
                ],
                ["500", "Server error", "Our quantum computer is overheating."],
              ]}
            />
          </section>
        </div>
      </div>
    </>
  );
};

export default DocsPage;
