import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Contact IsLeapYear: Talk to a leap year specialist.";
export const size = ogSize;
export const contentType = ogContentType;

const Image = () =>
  renderOgImage({
    eyebrow: "Contact",
    title: "Talk to a leap year specialist.",
  });

export default Image;
