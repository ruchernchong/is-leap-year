import { cacheLife } from "next/cache";
import type { NextRequest } from "next/server";
import {
  findNextGregorianLeapYear,
  isGregorianLeapYear,
} from "@/utils/leap-year";
import { successResponse } from "@/utils/response";

const checkYear = async (year: number) => {
  "use cache";
  cacheLife("max");

  const isLeapYear = isGregorianLeapYear(year);

  return {
    isLeapYear,
    daysInFebruary: isLeapYear ? 29 : 28,
    nextLeapYear: findNextGregorianLeapYear(year),
    yearChecked: year,
  };
};

export const GET = async (_request: NextRequest) => {
  const year = new Date().getFullYear();

  return successResponse(await checkYear(year));
};
