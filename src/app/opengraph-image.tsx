import { ImageResponse } from "next/og";
import { proof, seo, site } from "@/content";

export const dynamic = "force-static";
export const alt = seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share card: dark canvas, one faint ember glow, the headline and the three proof numbers. */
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
          background: "#0a0a0b",
          color: "#ededee",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#9a9aa1" }}>
          <svg width="44" height="44" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="16" fill="#d2361f" />
            <path d="M18 44V21.5l14 15 14-15V44" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {`${site.name} · ${site.role}, ${site.company}`}
        </div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.02 }}>{seo.ogTagline}</div>
        <div style={{ display: "flex", gap: 20 }}>
          {proof.items.map((p) => (
            <div
              key={p.label}
              style={{ display: "flex", flexDirection: "column", padding: "20px 24px", borderRadius: 16, border: "1px solid rgba(255,255,255,0.08)", background: "#111113", minWidth: 330 }}
            >
              <div style={{ fontSize: 48, fontWeight: 700, color: "#ededee" }}>{`${p.value}${p.suffix}`}</div>
              <div style={{ fontSize: 22, color: "#9a9aa1" }}>{p.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
