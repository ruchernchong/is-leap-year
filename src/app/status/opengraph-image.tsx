import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "IsLeapYear system status: All systems operational.";
export const size = ogSize;
export const contentType = ogContentType;

const Image = () =>
  renderOgImage({
    eyebrow: "System status",
    title: "All systems operational.",
  });

export default Image;
