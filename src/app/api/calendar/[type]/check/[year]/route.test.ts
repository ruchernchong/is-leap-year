import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { GET } from "./route";

vi.mock("next/cache", () => ({ cacheLife: vi.fn() }));

vi.mock("next/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/server")>()),
  after: vi.fn(),
}));

const checkCalendar = async (type: string, year: string) => {
  const request = new NextRequest(
    `http://localhost:3000/api/calendar/${type}/check/${year}`,
  );
  const params = Promise.resolve({ type, year });
  const response = await GET(request, { params });
  const json = await response.json();
  return { response, json };
};

describe("GET /api/calendar/[type]/check/[year]", () => {
  describe("gregorian and julian", () => {
    it("should identify 1900 as a Julian but not Gregorian leap year", async () => {
      const gregorian = await checkCalendar("gregorian", "1900");
      const julian = await checkCalendar("julian", "1900");

      expect(gregorian.json.data.isLeapYear).toBe(false);
      expect(gregorian.json.data.daysInFebruary).toBe(28);
      expect(julian.json.data.isLeapYear).toBe(true);
      expect(julian.json.data.daysInFebruary).toBe(29);
    });

    it("should accept a mixed-case calendar type", async () => {
      const { response, json } = await checkCalendar("Gregorian", "2024");

      expect(response.status).toBe(200);
      expect(json.data.type).toBe("gregorian");
      expect(json.data.isLeapYear).toBe(true);
    });
  });

  describe("hebrew", () => {
    const cases = [
      { year: "5784", isLeap: true, months: 13, cycleYear: 8 },
      { year: "5785", isLeap: false, months: 12, cycleYear: 9 },
      { year: "5776", isLeap: true, months: 13, cycleYear: 19 },
    ];

    cases.forEach(({ year, isLeap, months, cycleYear }) => {
      it(`should return year ${cycleYear} of the Metonic cycle for ${year}`, async () => {
        const { response, json } = await checkCalendar("hebrew", year);

        expect(response.status).toBe(200);
        expect(json.data.isLeapYear).toBe(isLeap);
        expect(json.data.hebrew_months).toBe(months);
        expect(json.data.current_metonic_cycle_year).toBe(cycleYear);
      });
    });
  });

  describe("chinese", () => {
    const cases = [
      { year: "1984", isLeap: true, months: 13, animal: "Rat" },
      { year: "2024", isLeap: false, months: 12, animal: "Dragon" },
      { year: "2025", isLeap: true, months: 13, animal: "Snake" },
      { year: "2026", isLeap: false, months: 12, animal: "Horse" },
    ];

    cases.forEach(({ year, isLeap, months, animal }) => {
      it(`should return the Year of the ${animal} for ${year}`, async () => {
        const { response, json } = await checkCalendar("chinese", year);

        expect(response.status).toBe(200);
        expect(json.data.isLeapYear).toBe(isLeap);
        expect(json.data.lunar_months).toBe(months);
        expect(json.data.zodiac_animal).toBe(animal);
      });
    });
  });

  describe("error handling", () => {
    it("should reject an unsupported calendar type", async () => {
      const { response, json } = await checkCalendar("mayan", "2024");

      expect(response.status).toBe(400);
      expect(json.error.message).toContain("Unsupported calendar type");
    });

    const invalidYears = ["abc", "0", "10000"];

    invalidYears.forEach((year) => {
      it(`should reject invalid year: ${year}`, async () => {
        const { response, json } = await checkCalendar("gregorian", year);

        expect(response.status).toBe(400);
        expect(json.error.message).toContain("between 1 and 9999");
      });
    });
  });
});
