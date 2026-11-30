import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { isGregorianLeapYear } from "@/utils/leap-year";

export const alt = "IsLeapYear: is this year a leap year?";
export const size = ogSize;
export const contentType = ogContentType;

export { generateStaticParams } from "./page";

const Image = async ({ params }: { params: Promise<{ year: string }> }) => {
  const year = Number((await params).year);
  return renderOgImage({
    question: `Is ${year} a leap year?`,
    answer: isGregorianLeapYear(year) ? "Yes." : "No.",
  });
};

export default Image;
