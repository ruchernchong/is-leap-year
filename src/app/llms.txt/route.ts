import { NextResponse } from "next/server";
import { BRAND_NAME, DOMAIN_NAME } from "@/constants";

const BASE = `https://${DOMAIN_NAME}`;

export const GET = () => {
  const content = `# ${BRAND_NAME}

> Leap year answers and a free, keyless JSON API. A year is a leap year in the Gregorian calendar if it is divisible by 4, except century years, which must also be divisible by 400. So 2024 and 2000 are leap years; 1900 and 2100 are not.

${BRAND_NAME} is a deliberately over-engineered take on a one-line problem: the marketing (Quantum LeapCore™, military-grade encryption) is satire, but every answer and endpoint is real and correct.

## Guides

- [What is a leap year?](${BASE}/leap-year): The 4, 100 and 400 rules, why they exist, the Julian-to-Gregorian switch and when countries adopted it, other calendars, and an FAQ.
- [List of leap years](${BASE}/leap-years): Every Gregorian leap year from 1584 to 2400 by century, with skipped century years marked.
- [Leap year code in every language](${BASE}/leap-year-code): The correct check in JavaScript, TypeScript, Python, Java, C#, Go, Rust, PHP, Ruby, Swift, Kotlin, C, SQL, Excel and Bash, plus common leap year bugs.
- [Is a given year a leap year?](${BASE}/year/2028): One page per year from 1582 to 9999 at /year/{year}, with the answer, the rule step that decides it, weekdays, and the previous and next leap year.

## API

No authentication. Base URL ${BASE}. Every response is \`{ "status", "data", "meta": { "timestamp" } }\`; errors return \`{ "status", "error": { "code", "message" } }\`.

- [API documentation](${BASE}/docs): Full reference with examples.
- \`GET /api/check\`: The current year.
- \`GET /api/check/{year}\`: Any Gregorian year from 1582 to 9999. Returns \`isLeapYear\`, \`daysInFebruary\`, \`nextLeapYear\` and \`yearChecked\`.
- \`POST /api/check/batch\`: Body \`{ "years": [2024, 2025] }\`, up to 100 years.
- \`GET /api/calendar/{type}/check/{year}\`: \`type\` is gregorian, julian, hebrew or chinese; year 1 to 9999.
- \`GET /api/stats/range?start={year}&end={year}\`: Leap year count in a range, with the list when the range is under 100 years.
- \`GET /api/stats/distribution?start={year}&end={year}\`: Leap years by decade; defaults to 1900–2100, capped at 1,000 years.

Example: \`curl ${BASE}/api/check/2024\` returns \`{ "status": 200, "data": { "isLeapYear": true, "daysInFebruary": 29, "nextLeapYear": 2028, "yearChecked": 2024 }, ... }\`.

## Optional

- [Tools](${BASE}/tools): Batch checker and decade browser.
- [Status](${BASE}/status): Service status.
- [Source code](https://github.com/ruchernchong/is-leap-year): Next.js app on GitHub.
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
};
