import { cacheLife } from "next/cache";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { isGregorianLeapYear } from "@/utils/leap-year";

export const alt = "IsLeapYear: is this year a leap year?";
export const size = ogSize;
export const contentType = ogContentType;

// The card states this year's answer, so the year is cached rather than fixed at build time
const getCurrentYear = async () => {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
};

const Image = async () => {
  const year = await getCurrentYear();
  return renderOgImage({
    question: `Is ${year} a leap year?`,
    answer: isGregorianLeapYear(year) ? "Yes." : "No.",
  });
};

export default Image;
