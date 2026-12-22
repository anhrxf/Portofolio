import { ImageResponse } from "next/og"
import { profile, projects } from "@/lib/data"

export const alt = `${profile.name} — ${profile.role} Portfolio`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(ellipse 80% 60% at 82% 18%, rgba(37,99,235,0.42), transparent 60%), radial-gradient(ellipse 60% 50% at 15% 88%, rgba(79,70,229,0.28), transparent 62%), linear-gradient(145deg, #050510 0%, #091229 56%, #050814 100%)",
          color: "#F4F7FF",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 9999,
                background: "#3B82F6",
                boxShadow: "0 0 24px #3B82F6",
              }}
            />
            <span>{profile.name}</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: 9999,
              border: "1px solid rgba(147,197,253,0.3)",
              background: "rgba(37,99,235,0.18)",
              fontSize: 16,
              color: "#BFDBFE",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            {`Portfolio · ${projects.length} Proyek`}
          </div>
        </div>

        {/* Main display headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              color: "#FFFFFF",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Design × Code</span>
            <span style={{ color: "#60A5FA" }}>Modern Web &amp; Apps.</span>
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#CBD5E1",
              maxWidth: 840,
              lineHeight: 1.4,
            }}
          >
            {`${profile.role} · Mahasiswa ${profile.studyFocus} (UMDP) — UI Design, Fullstack Web, Flutter, AI/ML & QA Testing.`}
          </div>
        </div>

        {/* Bottom tag row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {["Next.js", "Laravel", "Flutter", "PyTorch", "Supabase", "QA"].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    display: "flex",
                    padding: "8px 16px",
                    borderRadius: 9999,
                    border: "1px solid rgba(255,255,255,0.16)",
                    background: "rgba(255,255,255,0.06)",
                    fontSize: 16,
                    color: "#E2E8F0",
                  }}
                >
                  {tag}
                </div>
              )
            )}
          </div>
          <div style={{ fontSize: 18, color: "#93C5FD" }}>
            github.com/anhrxf
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
