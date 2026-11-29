import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { PageHeader } from "@/components/page-header";
import { BRAND_NAME } from "@/constants";
import { isGregorianLeapYear } from "@/utils/leap-year";

export const metadata: Metadata = {
  title: "System Status",
  description:
    "Live status of the IsLeapYear API, Quantum LeapCore™ and February itself.",
  openGraph: {
    title: `System Status | ${BRAND_NAME}`,
    description:
      "Live status of the IsLeapYear API, Quantum LeapCore™ and February itself.",
    url: "/status",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `System Status | ${BRAND_NAME}`,
    description:
      "Live status of the IsLeapYear API, Quantum LeapCore™ and February itself.",
  },
  alternates: {
    canonical: "/status",
  },
};

const CheckIcon = ({ circle = false }: { circle?: boolean }) => (
  <svg
    width={circle ? 56 : 16}
    height={circle ? 56 : 16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={circle ? 2.2 : 2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="text-success shrink-0"
  >
    {circle && <circle cx="12" cy="12" r="10" />}
    <path d={circle ? "m7.5 12.5 3 3 6-6.5" : "m5 12.5 4.5 4.5L19 7"} />
  </svg>
);

const StatusPage = async () => {
  // The maintenance date and February copy depend on today's date
  "use cache";
  cacheLife("max");

  const now = new Date();
  const year = now.getFullYear();
  const today = Date.UTC(year, now.getMonth(), now.getDate());
  let nextLeap = year;
  while (
    !(isGregorianLeapYear(nextLeap) && Date.UTC(nextLeap, 1, 29) >= today)
  ) {
    nextLeap++;
  }
  const maintenanceDay = new Date(Date.UTC(nextLeap, 1, 29)).toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    },
  );

  const services = [
    ["Quantum LeapCore™", "The modulo operator, in superposition"],
    ["Gregorian rules", "Divisible by 4, except 100, except 400"],
    ["Other calendars", "Julian, Hebrew and Chinese"],
    ["Batch endpoint", "Up to 100 years per request"],
    ["Live request counter", "Realtime updates on the homepage"],
    [
      "February",
      nextLeap === year
        ? `29 days in ${year}`
        : `${isGregorianLeapYear(year) ? 29 : 28} days this year, 29 in ${nextLeap}`,
    ],
  ];

  return (
    <>
      <PageHeader
        eyebrow="System status"
        title={
          <span className="flex items-center gap-5">
            <CheckIcon circle />
            All systems operational.
          </span>
        }
        lead="February is behaving. Every endpoint is answering, and the calendar has not moved since 1582."
      />

      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-8">
        <div className="border-line bg-raised rounded-lg border">
          {services.map(([name, note], index) => (
            <div
              key={name}
              className={`flex flex-wrap items-center gap-6 px-6 py-5 ${index > 0 ? "border-line border-t" : ""}`}
            >
              <div className="flex flex-[1_1_240px] flex-col gap-1">
                <span className="text-[17px] font-semibold">{name}</span>
                <span className="text-muted text-sm">{note}</span>
              </div>
              <div className="flex min-w-0 flex-[2_1_320px] flex-col gap-1.5">
                <div
                  aria-hidden="true"
                  className="grid h-7 grid-cols-[repeat(45,minmax(0,1fr))] gap-0.5"
                >
                  {Array.from({ length: 45 }, (_, bar) => (
                    <span
                      // biome-ignore lint/suspicious/noArrayIndexKey: bars are identical, fixed placeholders
                      key={`${name}-${bar}`}
                      className="bg-success rounded-[2px]"
                    />
                  ))}
                </div>
                <div className="text-muted flex justify-between text-xs">
                  <span>90 days ago</span>
                  <span>Today</span>
                </div>
              </div>
              <span className="text-success flex items-center gap-1.5 text-sm font-semibold">
                <CheckIcon />
                Operational
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="border-line border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-12 px-4 pt-14 pb-18 sm:px-8">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
            <h2 className="font-display text-2xl font-bold">
              Scheduled maintenance
            </h2>
            <div className="border-line bg-raised flex flex-col gap-2.5 rounded-lg border p-6">
              <span className="text-muted text-xs font-semibold tracking-wider uppercase">
                {maintenanceDay} · all day
              </span>
              <span className="font-display text-[22px] font-bold">
                February extended by one day
              </span>
              <p className="text-muted text-[17px] leading-relaxed">
                A 29th day will be added to February. Responses for {nextLeap}{" "}
                will return <code className="text-ink font-mono">true</code>. No
                action is required, though you may want to check your payroll
                code.
              </p>
            </div>
          </div>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
            <h2 className="font-display text-2xl font-bold">Past incidents</h2>
            <div className="border-line bg-raised rounded-lg border p-6">
              <p className="text-muted text-[17px] leading-relaxed">
                No incidents in the last 90 days. The last time anything went
                wrong, it was 1900 and it was your code.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StatusPage;
