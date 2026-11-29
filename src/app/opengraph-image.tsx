import { ImageResponse } from "next/og";
import { profile, studio } from "@/data/site";

// Social share card (WhatsApp, LinkedIn, X, Slack…). Same palette and mark as the site.
export const alt = `${studio.name} — ${studio.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(900px 520px at 100% 0%, rgba(255,91,31,0.28), transparent 70%), #0e0e0c",
          color: "#f1eee7",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 64 64">
            <path d="M40.6 21.4A15 15 0 1 0 45 32H33" fill="none" stroke="#f1eee7" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="51.5" cy="48.5" r="5" fill="#ff5b1f" />
          </svg>
          <div style={{ fontSize: 26, color: "#a19d93", letterSpacing: 2, textTransform: "uppercase" }}>{profile.location}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "flex-end", fontSize: 132, fontWeight: 700, letterSpacing: -6, lineHeight: 1 }}>
            gladwinstudio
            <div style={{ width: 22, height: 22, marginLeft: -10, marginBottom: 14, borderRadius: 999, background: "#ff5b1f" }} />
          </div>
          <div style={{ marginTop: 28, fontSize: 38, lineHeight: 1.3, color: "#a19d93", maxWidth: 940 }}>{studio.headline}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#a19d93" }}>
          <div style={{ display: "flex" }}>Websites · Web apps · AI integrations</div>
          <div style={{ display: "flex", color: "#f1eee7" }}>by {profile.name}</div>
        </div>
      </div>
    ),
    size,
  );
}
