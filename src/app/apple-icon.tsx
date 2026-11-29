import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const AppleIcon = () =>
  new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#F7F7F5",
      }}
    >
      <svg width={124} height={124} viewBox="0 0 16 16" aria-hidden="true">
        <path
          d="M4 1h8a3 3 0 0 1 3 3v5.5L9.5 15H4a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3z"
          fill="#15151A"
        />
        <path d="M15 9.5 9.5 15v-3.5a2 2 0 0 1 2-2z" fill="#FF5A36" />
      </svg>
    </div>,
    size,
  );

export default AppleIcon;
