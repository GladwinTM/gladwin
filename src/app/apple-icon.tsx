import { ImageResponse } from "next/og";

// iOS home-screen icon. Same mark as app/icon.svg, rendered to PNG.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0e0e0c" }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d="M40.6 21.4A15 15 0 1 0 45 32H33" fill="none" stroke="#f1eee7" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="51.5" cy="48.5" r="5" fill="#ff5b1f" />
        </svg>
      </div>
    ),
    size,
  );
}
