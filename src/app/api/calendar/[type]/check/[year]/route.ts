import { cacheLife } from "next/cache";
import type { NextRequest } from "next/server";
import {
  getDaysInFebruary,
  isChineseLeapYear,
  isGregorianLeapYear,
  isHebrewLeapYear,
  isJulianLeapYear,
} from "@/utils/leap-year";
import { errorResponse, successResponse } from "@/utils/response";

const checkCalendarYear = async (calendar: string, year: number) => {
  "use cache";
  cacheLife("max");

  let isLeapYear: boolean;
  switch (calendar) {
    case "gregorian":
      isLeapYear = isGregorianLeapYear(year);
      break;
    case "julian":
      isLeapYear = isJulianLeapYear(year);
      break;
    case "hebrew":
      isLeapYear = isHebrewLeapYear(year);
      break;
    case "chinese":
      isLeapYear = isChineseLeapYear(year);
      break;
    default:
      isLeapYear = false;
  }

  const calendarInfo: Record<string, unknown> = {};

  if (calendar === "hebrew") {
    calendarInfo.hebrew_months = isLeapYear ? 13 : 12;
    calendarInfo.current_metonic_cycle_year = ((year - 1) % 19) + 1;
  } else if (calendar === "chinese") {
    calendarInfo.lunar_months = isLeapYear ? 13 : 12;
    calendarInfo.zodiac_animal = [
      "Monkey",
      "Rooster",
      "Dog",
      "Pig",
      "Rat",
      "Ox",
      "Tiger",
      "Rabbit",
      "Dragon",
      "Snake",
      "Horse",
      "Goat",
    ][year % 12];
  }

  return {
    type: calendar,
    isLeapYear,
    daysInFebruary: getDaysInFebruary(calendar, year),
    yearChecked: year,
    ...calendarInfo,
  };
};

export const GET = async (
  _request: NextRequest,
  { params }: { params: Promise<{ type: string; year: string }> },
) => {
  const { type, year: yearParam } = await params;
  const supportedCalendars = ["gregorian", "julian", "hebrew", "chinese"];

  if (!supportedCalendars.includes(type.toLowerCase())) {
    return errorResponse(
      `Unsupported calendar type. Supported types are: ${supportedCalendars.join(", ")}`,
    );
  }

  const year = Number.parseInt(yearParam, 10);
  if (Number.isNaN(year) || year < 1 || year > 9999) {
    return errorResponse("Year must be a number between 1 and 9999.");
  }

  return successResponse(await checkCalendarYear(type.toLowerCase(), year));
};
