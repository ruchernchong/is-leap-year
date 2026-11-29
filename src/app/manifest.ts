import type { MetadataRoute } from "next";
import { BRAND_NAME } from "@/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BRAND_NAME,
    short_name: "IsLeapYear",
    description: "High-performance leap year detection API",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f7f5",
    theme_color: "#15151a",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
