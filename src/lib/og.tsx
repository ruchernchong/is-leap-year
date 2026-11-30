import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { BRAND_NAME } from "@/constants";

/** Shared 1200×630 social card for Open Graph and Twitter. Light values only: social platforms don't follow dark mode. */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const INK = "#15151A";
const MUTED = "#5F5F68";
const SURFACE = "#F7F7F5";
const ACCENT = "#FF5A36";
const ACCENT_TEXT = "#B8361A";

const PAGE_PATH =
  "M4 1h8a3 3 0 0 1 3 3v5.5L9.5 15H4a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3z";
const FOLD_PATH = "M15 9.5 9.5 15v-3.5a2 2 0 0 1 2-2z";

const Mark = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
    <path d={PAGE_PATH} fill={INK} />
    <path d={FOLD_PATH} fill={ACCENT} />
  </svg>
);

/** Fetches a subset of a Google Font as TTF, which is the format ImageResponse accepts. */
const loadGoogleFont = async (family: string, weight: number, text: string) => {
  "use cache";
  cacheLife("max");

  const url = `https://fonts.googleapis.com/css2?family=${family.replaceAll(" ", "+")}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const source = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!source) {
    throw new Error(`Could not load ${family} ${weight}`);
  }
  return (await fetch(source[1])).arrayBuffer();
};

// One subset of every printable ASCII character, so each font is fetched once per build instead of once per card
const FONT_TEXT = String.fromCharCode(
  ...Array.from({ length: 95 }, (_, index) => 32 + index),
);

type OgCardProps =
  | { question: string; answer: string }
  | { eyebrow: string; title: string };

export const renderOgImage = async (props: OgCardProps) => {
  // Fall back to the default font rather than failing the image if Google Fonts is unreachable
  const fonts = await Promise.all([
    loadGoogleFont("Inter Tight", 800, FONT_TEXT).then((data) => ({
      name: "Inter Tight",
      data,
      weight: 800 as const,
    })),
    loadGoogleFont("Inter", 500, FONT_TEXT).then((data) => ({
      name: "Inter",
      data,
      weight: 500 as const,
    })),
    loadGoogleFont("Inter", 600, FONT_TEXT).then((data) => ({
      name: "Inter",
      data,
      weight: 600 as const,
    })),
  ]).catch((error) => {
    console.error("Failed to load OG image fonts:", error);
    return undefined;
  });

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: SURFACE,
        color: INK,
        position: "relative",
        overflow: "hidden",
        fontFamily: "Inter Tight",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -60,
          bottom: -80,
          display: "flex",
        }}
      >
        <Mark size={560} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <Mark size={56} />
        <span
          style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.04em" }}
        >
          {BRAND_NAME}
        </span>
      </div>
      {"question" in props ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <span
            style={{
              fontFamily: "Inter",
              fontWeight: 500,
              fontSize: 44,
              color: MUTED,
            }}
          >
            {props.question}
          </span>
          <span
            style={{
              fontSize: 260,
              fontWeight: 800,
              lineHeight: 0.82,
              letterSpacing: "-0.06em",
            }}
          >
            {props.answer}
          </span>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            maxWidth: 600,
          }}
        >
          <span
            style={{
              fontFamily: "Inter",
              fontWeight: 600,
              fontSize: 32,
              color: ACCENT_TEXT,
            }}
          >
            {props.eyebrow}
          </span>
          <span
            style={{
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
            }}
          >
            {props.title}
          </span>
        </div>
      )}
    </div>,
    { ...ogSize, fonts },
  );
};
