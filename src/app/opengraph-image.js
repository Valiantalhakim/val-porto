import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Valiant Althaf Alhakim, Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const portrait = await readFile(join(process.cwd(), "public", "Foto-Valiant-Transparan.png"));

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(125deg, #020617 40%, #0c2943)",
          color: "#f8fafc",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 700 }}>
          <div style={{ color: "#7dd3fc", fontSize: 26, fontWeight: 700 }}>
            SOFTWARE ENGINEER
          </div>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1, marginTop: 18 }}>
            Valiant Althaf Alhakim
          </div>
          <div style={{ color: "#cbd5e1", fontSize: 27, marginTop: 32 }}>
            Full-stack web · Flutter · AI & automation
          </div>
        </div>

        {/* ImageResponse renders its own image element. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={"data:image/png;base64," + portrait.toString("base64")}
          alt=""
          width={300}
          height={340}
          style={{ objectFit: "cover", borderRadius: 36, border: "2px solid #38bdf8" }}
        />
      </div>
    ),
    size,
  );
}
