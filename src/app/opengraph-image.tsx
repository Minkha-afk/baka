import { ImageResponse } from "next/og";

export const alt = "Minhazul Islam Choudhury — DevOps & Full-Stack Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          background: "#d8dbe2",
          color: "#1f2533",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #3b5bdb, #6741d9)",
              color: "#fff",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            MC
          </div>
          <div style={{ fontSize: 26, color: "#5b6478", letterSpacing: 2 }}>
            PORTFOLIO · GUWAHATI, INDIA
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>
            Minhazul Islam
          </div>
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: -3,
              backgroundImage: "linear-gradient(90deg, #3b5bdb, #0e8fb0, #6741d9)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Choudhury
          </div>
          <div style={{ marginTop: 28, fontSize: 36, color: "#3b4356" }}>
            DevOps & Full-Stack Engineer
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 24, color: "#3b5bdb" }}>
          {["Docker Swarm", "CI/CD", "Nginx", "Node.js", "GraphQL", "Next.js"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 999,
                background: "#e4e7ed",
                boxShadow: "4px 4px 10px #b8bcc6, -4px -4px 10px #f4f6fa",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
