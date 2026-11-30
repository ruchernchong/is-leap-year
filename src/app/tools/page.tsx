import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import type { WebPage, WithContext } from "schema-dts";
import { BatchChecker } from "@/components/batch-checker";
import { DecadeBrowser } from "@/components/decade-browser";
import { PageHeader } from "@/components/page-header";
import { StructuredData } from "@/components/structured-data";
import { Terminal } from "@/components/terminal";
import { BRAND_NAME, DOMAIN_NAME } from "@/constants";

export const metadata: Metadata = {
  title: "Leap Year Tools & Calculator",
  description:
    "Free leap year calculator, batch tester, and developer code snippets. Test multiple years, explore leap year facts, and integrate our API into your applications.",
  openGraph: {
    title: `Leap Year Tools & Calculator | ${BRAND_NAME}`,
    description:
      "Free leap year calculator, batch tester, and developer code snippets. Test multiple years and explore leap year facts.",
    url: "/tools",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Leap Year Tools & Calculator | ${BRAND_NAME}`,
    description:
      "Free leap year calculator, batch tester, and developer code snippets. Test multiple years and explore leap year facts.",
  },
  alternates: {
    canonical: "/tools",
  },
};

const FACTS = [
  <>
    The Gregorian calendar has{" "}
    <Link href="/leap-years" className="font-semibold hover:underline">
      97 leap years in every 400
    </Link>
    , which averages out to 365.2425 days a year.
  </>,
  "A real solar year is about 365.2422 days, so the calendar still drifts, just slowly enough to be someone else’s problem.",
  <>
    People born on February 29 are called leaplings.{" "}
    <Link href="/leap-year#faq" className="text-accent-text font-semibold">
      More leap year answers
    </Link>
  </>,
  <>
    <Link href="/year/2000" className="font-semibold hover:underline">
      2000
    </Link>{" "}
    was a leap year because it divides by 400.{" "}
    <Link href="/year/2100" className="font-semibold hover:underline">
      2100
    </Link>{" "}
    will not be.
  </>,
];

const SNIPPET = [
  "// Outsource your modulo",
  'const res = await fetch("https://isleapyear.app/api/check/2028");',
  "const { data } = await res.json();",
  "",
  "if (data.isLeapYear) {",
  '  console.log("February has", data.daysInFebruary, "days");',
  "}",
];

const ToolsPage = async () => {
  "use cache";
  cacheLife("max");

  const structuredData: WithContext<WebPage> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Leap Year Tools & Calculator",
    description:
      "Free leap year calculator, batch tester, and developer code snippets for developers.",
    url: `https://${DOMAIN_NAME}/tools`,
    isPartOf: {
      "@type": "WebSite",
      name: BRAND_NAME,
      url: `https://${DOMAIN_NAME}`,
    },
  };
  const currentDecade = Math.floor(new Date().getFullYear() / 10) * 10;

  return (
    <>
      <StructuredData data={structuredData} />
      <PageHeader
        eyebrow="Tools"
        title="A workbench for the calendar-curious."
        lead="Everything here applies the same rules as the API. Check a pile of years, browse a decade, or copy a snippet."
      />
      <section className="border-line border-t">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8">
          <BatchChecker />
        </div>
      </section>
      <section className="border-line border-t">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8">
          <DecadeBrowser initialDecade={currentDecade} />
        </div>
      </section>
      <section className="border-line border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-start gap-12 px-4 pt-14 pb-18 sm:px-8">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
            <h2 className="font-display text-2xl font-bold">
              Things you can now say at parties
            </h2>
            <ul>
              {FACTS.map((fact, index) => (
                <li
                  // biome-ignore lint/suspicious/noArrayIndexKey: a fixed list that never reorders
                  key={index}
                  className="border-line border-t py-3.5 text-[17px] leading-relaxed last:border-b"
                >
                  {fact}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-4">
            <h2 className="font-display text-2xl font-bold">Snippet</h2>
            <Terminal
              title="JavaScript"
              status="fetch"
              copy={SNIPPET.join("\n")}
            >
              {SNIPPET.map((line, index) => (
                <div
                  // biome-ignore lint/suspicious/noArrayIndexKey: a fixed snippet whose lines can repeat
                  key={`snippet-${index}`}
                  className={index === 0 ? "text-term-muted" : undefined}
                >
                  {line || "\u00a0"}
                </div>
              ))}
            </Terminal>
          </div>
        </div>
      </section>
    </>
  );
};

export default ToolsPage;
