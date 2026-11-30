import type { Route } from "next";
import Link from "next/link";
import { isGregorianLeapYear } from "@/utils/leap-year";

interface CompareTableProps {
  years?: number[];
}

/** Compares the naive `year % 4 === 0` with the Gregorian rule and flags disagreements. */
export const CompareTable = ({
  years = [2024, 1900, 2000],
}: CompareTableProps) => (
  <div className="border-line bg-raised overflow-x-auto rounded-lg border">
    <table className="w-full border-collapse text-[15px]">
      <thead>
        <tr className="text-left">
          {["Year", "year % 4 === 0", "IsLeapYear"].map((heading) => (
            <th
              key={heading}
              className="text-muted px-5 py-3.5 text-xs font-semibold tracking-wider uppercase"
            >
              {heading}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="font-mono">
        {years.map((year, index) => {
          const naive = year % 4 === 0;
          const correct = isGregorianLeapYear(year);
          const wrong = naive !== correct;
          return (
            <tr
              // biome-ignore lint/suspicious/noArrayIndexKey: years can repeat in user input, so the index keeps keys unique
              key={`${year}-${index}`}
              className={wrong ? "bg-wrong-bg font-medium" : undefined}
            >
              <td className="border-line border-t px-5 py-3.5">
                {year >= 1582 && year <= 9999 ? (
                  <Link
                    href={`/year/${year}` as Route}
                    className="underline-offset-4 hover:underline"
                  >
                    {year}
                  </Link>
                ) : (
                  year
                )}
              </td>
              <td
                className={`border-line border-t px-5 py-3.5 ${wrong ? "text-wrong" : ""}`}
              >
                {String(naive)}
                {wrong && " — wrong"}
              </td>
              <td className="border-line border-t px-5 py-3.5">
                {String(correct)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);
