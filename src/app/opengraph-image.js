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
          justifyContent: "center",
          background: "linear-gradient(135deg, #020617, #0c2943)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 36,
            left: 321,
            width: 558,
            height: 558,
            borderRadius: "50%",
            border: "2px solid #38bdf855",
            background: "radial-gradient(circle, #164e63, #0c2842 65%, #071a2e)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            width: 520,
            height: 520,
            borderRadius: "50%",
            overflow: "hidden",
          }}
        >
          {/* ImageResponse renders its own image element. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={"data:image/png;base64," + portrait.toString("base64")}
            alt=""
            width={520}
            height={491}
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>
    ),
    size,
  );
}
