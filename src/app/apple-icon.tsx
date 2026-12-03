import { ImageResponse } from "next/og";
import { buildFronds, FROND_HEX, frondSvgPath } from "@/lib/fronds";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The home-screen icon on phones: the palm burst on the site's paper colour. */
export default function AppleIcon() {
  const fronds = buildFronds();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f1f5f7",
      }}
    >
      <svg width="150" height="150" viewBox="-110 -110 220 220">
        {fronds.map((f, i) => (
          <path key={i} d={frondSvgPath(f, 100)} fill={FROND_HEX[f.color]} />
        ))}
      </svg>
    </div>,
    size,
  );
}
