import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "IsLeapYear API reference: One question. Six endpoints.";
export const size = ogSize;
export const contentType = ogContentType;

const Image = () =>
  renderOgImage({
    eyebrow: "API reference",
    title: "One question. Six endpoints.",
  });

export default Image;
