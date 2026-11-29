import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "IsLeapYear tools: A workbench for the calendar-curious.";
export const size = ogSize;
export const contentType = ogContentType;

const Image = () =>
  renderOgImage({
    eyebrow: "Tools",
    title: "A workbench for the calendar-curious.",
  });

export default Image;
